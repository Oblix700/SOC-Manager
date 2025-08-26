
import { collection, getDocs, addDoc, writeBatch, query, where, updateDoc, doc, DocumentReference } from 'firebase/firestore';
import { db } from '../src/lib/firebase/firebase';
import { promises as fs } from 'fs';
import path from 'path';
import type { Assessment, Course, Recipe, RecipeCategory, CourseType, RecipeIngredient } from '@/lib/types';

// Helper to find a document reference by name in a collection
async function findRefByName(collectionRef: any, name: string): Promise<DocumentReference | null> {
    const q = query(collectionRef, where("name", "==", name));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
        console.warn(`[Warning] Could not find document with name "${name}" in ${collectionRef.path}.`);
        return null;
    }
    return snapshot.docs[0].ref;
}

async function seedDatabase() {
    console.log('Starting database seed process...');

    const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd, assessmentsToAdd } = JSON.parse(jsonData);

    const courseTypesCollection = collection(db, 'course-types');
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const recipesCollection = collection(db, 'recipes');
    const assessmentsCollection = collection(db, 'assessments');
    const coursesCollection = collection(db, 'courses');

    const batch = writeBatch(db);

    // 1. Clear existing data to ensure a fresh start
    console.log('Clearing existing recipes and assessments...');
    const [existingRecipes, existingAssessments] = await Promise.all([
        getDocs(recipesCollection),
        getDocs(assessmentsCollection)
    ]);
    existingRecipes.forEach(doc => batch.delete(doc.ref));
    existingAssessments.forEach(doc => batch.delete(doc.ref));
    console.log(`  Marked ${existingRecipes.size} recipes and ${existingAssessments.size} assessments for deletion.`);

    // Commit deletions first
    await batch.commit();
    let newBatch = writeBatch(db); // Start a new batch for additions

    // 2. Seed Course Types
    console.log('Seeding course types...');
    const existingCourseTypes = (await getDocs(courseTypesCollection)).docs.map(d => d.data().name.toLowerCase());
    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            newBatch.set(doc(courseTypesCollection), courseType);
            console.log(`  Adding course type: "${courseType.name}"`);
        }
    }

    // 3. Seed Recipe Categories
    console.log('Seeding recipe categories...');
    const existingRecipeCategories = (await getDocs(recipeCategoriesCollection)).docs.map(d => d.data().name.toLowerCase());
    for (const category of recipeCategoriesToAdd) {
        if (!existingRecipeCategories.includes(category.name.toLowerCase())) {
            newBatch.set(doc(recipeCategoriesCollection), { name: category.name.trim() });
            console.log(`  Adding recipe category: "${category.name}"`);
        }
    }
    
    // Commit course types and recipe categories before we need to reference them
    await newBatch.commit();
    newBatch = writeBatch(db); // Reset batch

    // 4. Fetch the newly created reference data
    console.log('Fetching created reference data...');
    const [allCourseTypes, allCategories, allCourses] = await Promise.all([
        getDocs(courseTypesCollection),
        getDocs(recipeCategoriesCollection),
        getDocs(coursesCollection)
    ]);
    const courseTypeMap = new Map(allCourseTypes.docs.map(doc => [doc.data().name, doc.id]));
    const categoryMap = new Map(allCategories.docs.map(doc => [doc.data().name, doc.id]));
    const courseMapByName = new Map(allCourses.docs.map(doc => [doc.data().name, doc.ref]));
    console.log('Reference maps created.');

    // 5. Seed Assessments and link to Courses
    console.log('Seeding assessments...');
    const courseToAssessmentsMap = new Map<string, string[]>();
    for (const assessment of assessmentsToAdd) {
        const courseRef = courseMapByName.get(assessment.courseName);
        if (courseRef) {
            const assessmentData: Omit<Assessment, 'id'> = {
                name: assessment.name,
                type: assessment.type,
                maxScore: assessment.maxScore,
                courseId: courseRef.id,
            };
            const assessmentRef = doc(assessmentsCollection);
            newBatch.set(assessmentRef, assessmentData);

            if (!courseToAssessmentsMap.has(courseRef.id)) {
                courseToAssessmentsMap.set(courseRef.id, []);
            }
            courseToAssessmentsMap.get(courseRef.id)!.push(assessmentRef.id);
            console.log(`  Queued assessment "${assessment.name}" for course "${assessment.courseName}"`);
        } else {
            console.warn(`  [Warning] Course "${assessment.courseName}" not found for assessment "${assessment.name}". Skipping.`);
        }
    }
    
    // Update courses with their assessment IDs
    courseToAssessmentsMap.forEach((assessmentIds, courseId) => {
        const courseRef = doc(db, 'courses', courseId);
        newBatch.update(courseRef, { assessmentIds });
        console.log(`  Queued linking of ${assessmentIds.length} assessments to course ID ${courseId}.`);
    });
    
    // 6. Seed Recipes
    console.log('Seeding recipes...');
    for (const recipe of recipesToAdd) {
        const categoryId = categoryMap.get(recipe.categoryName);
        const courseTypeId = courseTypeMap.get(recipe.courseName);

        if (!categoryId) {
            console.warn(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
            continue;
        }
        if (!courseTypeId) {
            console.warn(`  [Warning] Course Type "${recipe.courseName}" not found for recipe "${recipe.name}". Skipping.`);
            continue;
        }

        const categoryData: RecipeCategory = { id: categoryId, name: recipe.categoryName };
        const newRecipe: Omit<Recipe, 'id'> = {
            recipeNumber: recipe.recipeNumber,
            name: recipe.name,
            description: `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
            category: categoryData,
            ingredients: recipe.ingredients || [],
            courseIds: [courseTypeId],
            method: recipe.method || [],
            notes: recipe.notes || [],
        };
        newBatch.set(doc(recipesCollection), newRecipe);
        console.log(`  Queued recipe #${recipe.recipeNumber}: "${recipe.name}"`);
    }

    // 7. Commit all additions and updates
    console.log('Committing all new data to the database...');
    await newBatch.commit();
    console.log('All seeding complete.');
}

seedDatabase().catch(e => {
  console.error("Seeding failed:", e);
  process.exit(1);
});
