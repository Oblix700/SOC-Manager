
import { collection, getDocs, addDoc, writeBatch, query, where, getCountFromServer, doc, type DocumentReference } from 'firebase/firestore';
import { db } from '../src/lib/firebase/firebase';
import { promises as fs } from 'fs';
import path from 'path';
import type { Assessment, Course, Recipe, RecipeCategory, CourseType, RecipeIngredient } from '@/lib/types';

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

    // =================================================================
    // 1. Seed Course Types and Recipe Categories
    // These are independent and can be done in one batch.
    // =================================================================
    console.log('Seeding course types and recipe categories...');
    let setupBatch = writeBatch(db);
    const existingCourseTypes = new Map((await getDocs(courseTypesCollection)).docs.map(d => [d.data().name.toLowerCase(), d.id]));
    const existingRecipeCategories = new Map((await getDocs(recipeCategoriesCollection)).docs.map(d => [d.data().name.toLowerCase(), d.id]));

    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.has(courseType.name.toLowerCase())) {
            const courseTypeRef = doc(courseTypesCollection);
            setupBatch.set(courseTypeRef, courseType);
            console.log(`  Queueing course type: "${courseType.name}"`);
        }
    }
    for (const category of recipeCategoriesToAdd) {
        if (!existingRecipeCategories.has(category.name.toLowerCase())) {
            const categoryRef = doc(recipeCategoriesCollection);
            setupBatch.set(categoryRef, { name: category.name.trim() });
            console.log(`  Queueing recipe category: "${category.name}"`);
        }
    }
    await setupBatch.commit();
    console.log('Finished seeding course types and recipe categories.');
    
    // =================================================================
    // 2. Clear existing dependent data (Recipes and Assessments)
    // =================================================================
    console.log('Clearing existing recipes and assessments for a clean import...');
    let deleteBatch = writeBatch(db);
    const [existingRecipes, existingAssessments] = await Promise.all([
        getDocs(recipesCollection),
        getDocs(assessmentsCollection)
    ]);
    existingRecipes.forEach(doc => deleteBatch.delete(doc.ref));
    existingAssessments.forEach(doc => deleteBatch.delete(doc.ref));
    await deleteBatch.commit();
    console.log(`  Deleted ${existingRecipes.size} recipes and ${existingAssessments.size} assessments.`);
    
    // =================================================================
    // 3. Fetch all reference data needed for linking
    // =================================================================
    console.log('Fetching all reference data (courses, categories)...');
    const [allCoursesSnapshot, allCourseTypesSnapshot, allCategoriesSnapshot] = await Promise.all([
        getDocs(coursesCollection),
        getDocs(courseTypesCollection),
        getDocs(recipeCategoriesCollection)
    ]);
    const courseMapByName = new Map(allCoursesSnapshot.docs.map(d => [d.data().name, d.ref]));
    const courseTypeMapByName = new Map(allCourseTypesSnapshot.docs.map(d => [d.data().name, d.id]));
    const categoryMapByName = new Map(allCategoriesSnapshot.docs.map(d => [d.data().name, d.id]));
    console.log('Reference maps created.');

    // =================================================================
    // 4. Seed Assessments and Recipes in a single, large batch
    // =================================================================
    let mainBatch = writeBatch(db);
    
    // Queue Assessment creation
    console.log('Queueing assessments for creation...');
    const courseToAssessmentsMap = new Map<string, string[]>();

    for (const assessment of assessmentsToAdd) {
        const courseRef = courseMapByName.get(assessment.courseName);
        if (courseRef) {
            const newAssessmentRef = doc(assessmentsCollection);
            const assessmentData: Omit<Assessment, 'id'> = {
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
        const courseRef = doc(db, 'courses', courseId);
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
        
        const newRecipeRef = doc(recipesCollection);
        const newRecipeData: Omit<Recipe, 'id'> = {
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
    // 5. Commit the main batch transactionally
    // =================================================================
    console.log('Committing main batch of recipes and assessments...');
    await mainBatch.commit();
    console.log('Database seeding completed successfully!');
}

seedDatabase().catch(e => {
  console.error("Seeding failed:", e);
  process.exit(1);
});
