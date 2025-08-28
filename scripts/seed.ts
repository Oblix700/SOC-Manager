/**
 * To run this script, use the command:
 * npm run db:seed
 */
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, CollectionReference, WriteBatch, doc } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { promises as fs } from 'fs';
import path from 'path';
import type { Recipe, RecipeCategory, CourseType, TextIngredient, RecipeIngredient } from './types'; // Using a local type definition for the script

// --- IMPORTANT ---
// This script uses the Firebase Admin SDK.
// Ensure your .env file has the FIREBASE_SERVICE_ACCOUNT variable set.
// ---

if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    console.error('ERROR: FIREBASE_SERVICE_ACCOUNT environment variable not set.');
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
const auth = getAuth();

const BATCH_SIZE = 400; // Firestore batch limit is 500 operations

async function seedCollection(collectionName: string, data: any[], keyField: string = 'name') {
    console.log(`Seeding collection: "${collectionName}"...`);
    const collectionRef = db.collection(collectionName);
    const existingDocsSnapshot = await collectionRef.get();
    const existingKeys = new Set(existingDocsSnapshot.docs.map(doc => doc.data()[keyField]?.toLowerCase()));

    let batch = db.batch();
    let operations = 0;
    let newDocsCount = 0;

    const commitBatch = async (currentBatch: WriteBatch) => {
        await currentBatch.commit();
        return db.batch();
    };

    for (const item of data) {
        if (!existingKeys.has(item[keyField].toLowerCase())) {
            const docRef = collectionRef.doc();
            batch.set(docRef, item);
            operations++;
            newDocsCount++;

            if (operations >= BATCH_SIZE) {
                console.log(`  Committing batch of ${operations} documents...`);
                batch = await commitBatch(batch);
                operations = 0;
            }
        }
    }

    if (operations > 0) {
        console.log(`  Committing final batch of ${operations} documents...`);
        await commitBatch(batch);
    }
    
    console.log(`  Added ${newDocsCount} new documents to "${collectionName}". ${existingKeys.size} documents already existed.`);
}

async function clearCollection(collectionName: string) {
    console.log(`Clearing collection: "${collectionName}"...`);
    const collectionRef = db.collection(collectionName);
    
    let snapshot;
    do {
        snapshot = await collectionRef.limit(BATCH_SIZE).get();
        if (snapshot.empty) {
            break;
        }

        const batch = db.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
        console.log(`  Deleted ${snapshot.size} documents...`);

    } while (snapshot.size > 0);
    
    console.log(`  Finished clearing "${collectionName}".`);
}

async function seedRecipes() {
    console.log('Seeding recipes...');

    const recipesCollection = db.collection('recipes');
    await clearCollection('recipes');
    await clearCollection('assessments');

    const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const { recipesToAdd, assessmentsToAdd, courseTypesToAdd } = JSON.parse(jsonData);

    // Fetch existing course types and categories to link them
    const courseTypesSnapshot = await db.collection('course-types').get();
    const courseTypeMap = new Map(courseTypesSnapshot.docs.map(doc => [doc.data().name.toLowerCase(), doc.id]));

    const recipeCategoriesSnapshot = await db.collection('recipe-categories').get();
    const categoryMap = new Map(recipeCategoriesSnapshot.docs.map(doc => [doc.data().name.toLowerCase(), { id: doc.id, name: doc.data().name }]));

    let recipeBatch = db.batch();
    let recipeOps = 0;
    let recipesAdded = 0;

    for (const recipe of recipesToAdd) {
        const courseTypeId = courseTypeMap.get(recipe.courseName.toLowerCase());
        const category = categoryMap.get(recipe.categoryName.toLowerCase());

        if (!courseTypeId) {
            console.warn(`  [Warning] Course Type "${recipe.courseName}" not found for recipe "${recipe.name}". Skipping.`);
            continue;
        }
        if (!category) {
            console.warn(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
            continue;
        }

        const newRecipe = {
            recipeNumber: recipe.recipeNumber,
            name: recipe.name,
            description: recipe.description || `A delicious recipe for ${recipe.name}.`,
            category: { id: category.id, name: category.name },
            ingredients: recipe.ingredients.map((ing: any) => ({ text: ing.text })), // Storing as TextIngredient for now
            courseTypeIds: [courseTypeId],
            method: recipe.method || [],
            notes: recipe.notes || [],
        };
        
        const newRecipeRef = recipesCollection.doc();
        recipeBatch.set(newRecipeRef, newRecipe);
        recipeOps++;
        recipesAdded++;

        if (recipeOps >= BATCH_SIZE) {
            await recipeBatch.commit();
            console.log(`  Committed batch of ${recipeOps} recipes...`);
            recipeBatch = db.batch();
            recipeOps = 0;
        }
    }

    if (recipeOps > 0) {
        await recipeBatch.commit();
        console.log(`  Committed final batch of ${recipeOps} recipes...`);
    }
    console.log(`  Successfully added ${recipesAdded} recipes.`);
    
    // Seed Assessments
    const assessmentsCollection = db.collection('assessments');
    const coursesSnapshot = await db.collection('courses').get();
    const courseMap = new Map(coursesSnapshot.docs.map(doc => [doc.data().name.toLowerCase(), doc.id]));

    let assessmentBatch = db.batch();
    let assessmentOps = 0;
    let assessmentsAdded = 0;

    for (const assessment of assessmentsToAdd) {
        const courseId = courseMap.get(assessment.courseName.toLowerCase());
        if (courseId) {
            const newAssessmentRef = assessmentsCollection.doc();
            assessmentBatch.set(newAssessmentRef, {
                ...assessment,
                courseId,
            });
            assessmentOps++;
            assessmentsAdded++;

            if(assessmentOps >= BATCH_SIZE) {
                await assessmentBatch.commit();
                assessmentBatch = db.batch();
                assessmentOps = 0;
            }
        }
    }
    if (assessmentOps > 0) {
        await assessmentBatch.commit();
    }
    console.log(`  Successfully added ${assessmentsAdded} assessments.`);
}


async function seedDatabase() {
    console.log('Starting database seed process using Admin SDK...');
    
    // Seed Ranks
    const ranks = [
      { name: "Mr", order: 0 }, { name: "Mrs", order: 1 }, { name: "Ms", order: 2 }, 
      { name: "Student", order: 3 }, { name: "Facilitator", order: 4 }, { name: "Admin", order: 5 }
    ];
    await seedCollection('ranks', ranks);

    // Seed UOMs
    const uoms = [
      { name: "Kilogram", abbreviation: "kg" }, { name: "Gram", abbreviation: "g" },
      { name: "Liter", abbreviation: "l" }, { name: "Milliliter", abbreviation: "ml" },
      { name: "Each", abbreviation: "each" }, { name: "Pieces", abbreviation: "pcs" },
      { name: "Teaspoon", abbreviation: "tsp" }, { name: "Tablespoon", abbreviation: "tbsp" },
      { name: "Cup", abbreviation: "cup" }, { name: "Pinch", abbreviation: "pinch" }
    ];
    await seedCollection('uoms', uoms, 'abbreviation');

    // Seed Ingredient Categories
    const ingredientCategories = [
        { name: "Produce" }, { name: "Meat & Poultry" }, { name: "Seafood" }, { name: "Dairy & Eggs" },
        { name: "Bakery & Breads" }, { name: "Pantry Staples" }, { name: "Spices & Seasonings" },
        { name: "Oils & Vinegars" }, { name: "Beverages" }, { name: "Canned Goods" }
    ];
    await seedCollection('ingredient-categories', ingredientCategories);
    
    // Seed an Admin user if one doesn't exist
    const adminEmail = "admin@schoolofcookery.com";
    try {
        await auth.getUserByEmail(adminEmail);
        console.log(`Admin user ${adminEmail} already exists.`);
    } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
            console.log(`Creating admin user: ${adminEmail}`);
            const userRecord = await auth.createUser({
                email: adminEmail,
                password: "password", // Advise user to change this immediately
                displayName: "Admin User",
                emailVerified: true,
            });
            await auth.setCustomUserClaims(userRecord.uid, { role: 'Main Admin' });
            
            const adminPersonnel = {
                forceNumber: 'ADMIN01',
                rank: 'Admin',
                initials: 'A',
                surname: 'User',
                email: adminEmail,
                role: 'Main Admin',
            };
            await db.collection('personnel').doc(userRecord.uid).set(adminPersonnel);
            console.log("Admin user created. IMPORTANT: Please log in and change the default password ('password').");
        }
    }

    // Now seed data from the JSON file
    const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const { courseTypesToAdd, recipeCategoriesToAdd } = JSON.parse(jsonData);

    await seedCollection('course-types', courseTypesToAdd.map((ct: any, index: number) => ({...ct, order: index})));
    await seedCollection('recipe-categories', recipeCategoriesToAdd);
    
    await seedRecipes();

    console.log('\nDatabase seeding completed successfully!');
}

seedDatabase().catch(e => {
  console.error("\n--- SEEDING FAILED ---");
  console.error(e);
  process.exit(1);
});
