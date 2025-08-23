
import { collection, getDocs, addDoc, writeBatch, query, where, updateDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase/firebase';
import { promises as fs } from 'fs';
import path from 'path';
import type { Assessment } from '@/lib/types';

async function seedDatabase() {
    console.log('Starting database seed process...');

    // Read data from JSON file
    const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd, assessmentsToAdd } = JSON.parse(jsonData);

    const courseTypesCollection = collection(db, 'course-types');
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const recipesCollection = collection(db, 'recipes');
    const assessmentsCollection = collection(db, 'assessments');
    const coursesCollection = collection(db, 'courses');

    // Clear existing recipes to ensure a fresh start
    console.log('Clearing existing recipes...');
    const existingRecipesSnapshot = await getDocs(recipesCollection);
    if (!existingRecipesSnapshot.empty) {
        const deleteBatch = writeBatch(db);
        existingRecipesSnapshot.docs.forEach(doc => deleteBatch.delete(doc.ref));
        await deleteBatch.commit();
        console.log(`  Deleted ${existingRecipesSnapshot.size} old recipes.`);
    } else {
        console.log('  No old recipes to delete.');
    }
    
    // Clear existing assessments to ensure a fresh start
    console.log('Clearing existing assessments...');
    const existingAssessmentsSnapshot = await getDocs(assessmentsCollection);
    if (!existingAssessmentsSnapshot.empty) {
        const deleteBatch = writeBatch(db);
        existingAssessmentsSnapshot.docs.forEach(doc => deleteBatch.delete(doc.ref));
        await deleteBatch.commit();
        console.log(`  Deleted ${existingAssessmentsSnapshot.size} old assessments.`);
    } else {
        console.log('  No old assessments to delete.');
    }

    // Seed Course Types
    console.log('Seeding course types...');
    const existingCourseTypes = (await getDocs(courseTypesCollection)).docs.map(doc => doc.data().name.toLowerCase());
    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            await addDoc(courseTypesCollection, courseType);
            console.log(`  Added course type: "${courseType.name}"`);
        }
    }
    const allCourseTypesSnapshot = await getDocs(courseTypesCollection);
    const courseTypeMap = new Map(allCourseTypesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    console.log('Course Type Map created.');

    // Seed Recipe Categories
    console.log('Seeding recipe categories...');
    const existingRecipeCategories = (await getDocs(recipeCategoriesCollection)).docs.map(doc => doc.data().name.toLowerCase());
    for (const category of recipeCategoriesToAdd) {
        const categoryName = category.name.trim();
        if (!existingRecipeCategories.includes(categoryName.toLowerCase())) {
            await addDoc(recipeCategoriesCollection, { name: categoryName });
            console.log(`  Added recipe category: "${categoryName}"`);
        }
    }
    const allCategoriesSnapshot = await getDocs(recipeCategoriesCollection);
    const categoryMap = new Map(allCategoriesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    console.log('Recipe Category Map created.');
    
    // Seed Assessments and link to Courses
    console.log('Seeding assessments...');
    const allCoursesSnapshot = await getDocs(coursesCollection);
    const courseMapByName = new Map(allCoursesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    const courseAssessmentMap: Record<string, string[]> = {};

    for (const assessment of assessmentsToAdd) {
        const courseId = courseMapByName.get(assessment.courseName);
        if (courseId) {
            const assessmentData: Omit<Assessment, 'id'> = {
                name: assessment.name,
                type: assessment.type,
                maxScore: assessment.maxScore,
                courseId: courseId,
            };
            const assessmentRef = await addDoc(assessmentsCollection, assessmentData);
            console.log(`  Added assessment "${assessment.name}" to course "${assessment.courseName}"`);

            if (!courseAssessmentMap[courseId]) {
                courseAssessmentMap[courseId] = [];
            }
            courseAssessmentMap[courseId].push(assessmentRef.id);

        } else {
            console.warn(`  [Warning] Course "${assessment.courseName}" not found for assessment "${assessment.name}". Skipping.`);
        }
    }

    // Update courses with their assessment IDs
    console.log('Updating courses with assessment IDs...');
    for (const [courseId, assessmentIds] of Object.entries(courseAssessmentMap)) {
        const courseRef = doc(db, 'courses', courseId);
        await updateDoc(courseRef, { assessmentIds });
        console.log(`  Linked ${assessmentIds.length} assessments to course ID ${courseId}.`);
    }

    // Seed Recipes
    console.log('Seeding recipes...');
    for (const recipe of recipesToAdd) {
        const recipeQuery = query(recipesCollection, where('recipeNumber', '==', recipe.recipeNumber));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            const categoryId = categoryMap.get(recipe.categoryName);
            const courseId = courseTypeMap.get(recipe.courseName);
            
            if (!categoryId) {
                 console.log(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
                 continue;
            }
             if (!courseId) {
                console.log(`  [Warning] Course Type "${recipe.courseName}" not found for recipe "${recipe.name}". Skipping.`);
                continue;
            }
            
            const categoryData = { id: categoryId, name: recipe.categoryName };
            const newRecipe = {
                recipeNumber: recipe.recipeNumber,
                name: recipe.name,
                description: `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
                category: categoryData,
                ingredients: [],
                courseIds: [courseId],
                method: [],
                notes: []
            };
            await addDoc(recipesCollection, newRecipe);
            console.log(`  Added recipe #${recipe.recipeNumber}: "${recipe.name}"`);
        } else {
            console.log(`  Recipe #${recipe.recipeNumber}: "${recipe.name}" already exists. Skipping.`)
        }
    }
    console.log('All seeding complete.');
}

seedDatabase().catch(e => {
  console.error("Seeding failed:", e);
  process.exit(1);
});
