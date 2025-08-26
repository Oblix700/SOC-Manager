
/**
 * To run this script, use the command:
 * npm run db:seed
 */
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, CollectionReference } from 'firebase-admin/firestore';
import { promises as fs } from 'fs';
import path from 'path';

// --- IMPORTANT ---
// This script uses the Firebase Admin SDK, which has privileged access to your
// Firebase project. It bypasses all security rules.
// To use it, you must first:
// 1. Go to your Firebase Project Settings -> Service Accounts.
// 2. Click "Generate new private key" to download a JSON file.
// 3. Set an environment variable named 'FIREBASE_SERVICE_ACCOUNT' with the
//    entire content of that JSON file.
// You can set this in your .env file like this:
// FIREBASE_SERVICE_ACCOUNT='{"type": "service_account", "project_id": "...", ...}'
// -----------------

if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    console.error('ERROR: FIREBASE_SERVICE_ACCOUNT environment variable not set.');
    console.error('Please follow the instructions in the script file to set it up.');
    process.exit(1);
}

try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    initializeApp({
        credential: cert(serviceAccount)
    });
} catch (error: any) {
    console.error('Failed to initialize Firebase Admin SDK. Please ensure your FIREBASE_SERVICE_ACCOUNT JSON is correct.');
    console.error('Error details:', error.message);
    process.exit(1);
}


const db = getFirestore();

async function deleteCollection(collectionRef: CollectionReference, batchSize: number = 50) {
    const query = collectionRef.limit(batchSize);
    let deleted = 0;

    while (true) {
        const snapshot = await query.get();
        if (snapshot.size === 0) {
            return deleted;
        }

        const batch = db.batch();
        snapshot.docs.forEach(doc => {
            batch.delete(doc.ref);
        });
        await batch.commit();

        deleted += snapshot.size;
    }
}


async function seedDatabase() {
    console.log('Starting database seed process using Admin SDK...');

    const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd, assessmentsToAdd } = JSON.parse(jsonData);

    // =================================================================
    // 0. Delete all existing data
    // =================================================================
    console.log('Deleting all existing data for a fresh start...');
    const collectionsToDelete = [
        'recipes',
        'assessments',
        'courses',
        'course-types',
        'recipe-categories',
        'personnel', // Note: This will delete users from Firestore but not from Firebase Auth
        'ranks',
        'uoms',
        'ingredient-categories',
        'ingredients',
        'enrollments',
    ];

    for (const collectionName of collectionsToDelete) {
        const collectionRef = db.collection(collectionName);
        const numDeleted = await deleteCollection(collectionRef);
        if (numDeleted > 0) {
            console.log(`  Deleted ${numDeleted} documents from "${collectionName}"`);
        }
    }
    console.log('Finished deleting existing data.');


    const courseTypesCollection = db.collection('course-types');
    const recipeCategoriesCollection = db.collection('recipe-categories');
    const recipesCollection = db.collection('recipes');
    const assessmentsCollection = db.collection('assessments');
    const coursesCollection = db.collection('courses');

    // =================================================================
    // 1. Seed Course Types and Recipe Categories
    // =================================================================
    console.log('Seeding course types and recipe categories...');
    let setupBatch = db.batch();
    
    let orderCounter = 0;
    for (const courseType of courseTypesToAdd) {
        const courseTypeRef = courseTypesCollection.doc();
        setupBatch.set(courseTypeRef, { ...courseType, order: orderCounter });
        orderCounter++;
        console.log(`  Queueing course type: "${courseType.name}"`);
    }
    for (const category of recipeCategoriesToAdd) {
        const categoryRef = recipeCategoriesCollection.doc();
        setupBatch.set(categoryRef, { name: category.name.trim() });
        console.log(`  Queueing recipe category: "${category.name}"`);
    }
    await setupBatch.commit();
    console.log('Finished seeding course types and recipe categories.');
    
    
    // =================================================================
    // 2. Fetch all reference data needed for linking
    // =================================================================
    console.log('Fetching all reference data (courses, categories)...');
    const [allCoursesSnapshot, allCourseTypesSnapshot, allCategoriesSnapshot] = await Promise.all([
        coursesCollection.get(),
        courseTypesCollection.get(),
        recipeCategoriesCollection.get()
    ]);
    const courseMapByName = new Map(allCoursesSnapshot.docs.map(d => [d.data().name, d.ref]));
    const courseTypeMapByName = new Map(allCourseTypesSnapshot.docs.map(d => [d.data().name, d.id]));
    const categoryMapByName = new Map(allCategoriesSnapshot.docs.map(d => [d.data().name, d.id]));
    console.log('Reference maps created.');

    // =================================================================
    // 3. Seed Assessments and Recipes in a single, large batch
    // =================================================================
    let mainBatch = db.batch();
    
    // Queue Assessment creation
    console.log('Queueing assessments for creation...');
    const courseToAssessmentsMap = new Map<string, string[]>();

    for (const assessment of assessmentsToAdd) {
        const courseRef = courseMapByName.get(assessment.courseName);
        if (courseRef) {
            const newAssessmentRef = assessmentsCollection.doc();
            const assessmentData = {
                name: assessment.name,
                type: assessment.type,
                maxScore: assessment.maxScore,
                courseId: courseRef.id,
            };
            mainBatch.set(newAssessmentRef, assessmentData);
            
            if (!courseToAssessmentsMap.has(courseRef.id)) {
                courseToAssessmentsMap.set(courseRef.id, []);
            }
            courseToAssessmentsMap.get(courseRef.id)!.push(newAssessmentRef.id);
        } else {
            console.warn(`  [Warning] Course "${assessment.courseName}" not found for assessment "${assessment.name}". Skipping.`);
        }
    }
    console.log('Finished queueing assessments.');

    // Queue updates to Courses with their new Assessment IDs
    console.log('Queueing updates to link assessments to courses...');
    courseToAssessmentsMap.forEach((assessmentIds, courseId) => {
        const courseRef = db.collection('courses').doc(courseId);
        mainBatch.update(courseRef, { assessmentIds });
        console.log(`  Queueing link of ${assessmentIds.length} assessments to course ID ${courseId}.`);
    });
    console.log('Finished queueing assessment links.');

    // Queue Recipe creation
    console.log('Queueing recipes for creation...');
    for (const recipe of recipesToAdd) {
        const categoryId = categoryMapByName.get(recipe.categoryName);
        const courseTypeId = courseTypeMapByName.get(recipe.courseName);

        if (!categoryId) {
            console.warn(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
            continue;
        }
        if (!courseTypeId) {
            console.warn(`  [Warning] Course Type "${recipe.courseName}" not found for recipe "${recipe.name}". Skipping.`);
            continue;
        }
        
        const newRecipeRef = recipesCollection.doc();
        const newRecipeData = {
            recipeNumber: recipe.recipeNumber,
            name: recipe.name,
            description: recipe.description || `A delicious recipe for ${recipe.name}.`,
            category: { id: categoryId, name: recipe.categoryName },
            ingredients: recipe.ingredients.map((ing: any) => ({
                text: ing.text, // Keep the simple text format for now
            })),
            courseIds: [courseTypeId],
            method: recipe.method || [],
            notes: recipe.notes || [],
        };
        mainBatch.set(newRecipeRef, newRecipeData);
    }
    console.log('Finished queueing recipes.');

    // =================================================================
    // 4. Commit the main batch transactionally
    // =================================================================
    console.log('Committing main batch of recipes and assessments...');
    await mainBatch.commit();
    console.log('Database seeding completed successfully!');
}

seedDatabase().catch(e => {
  console.error("Seeding failed:", e);
  process.exit(1);
});
