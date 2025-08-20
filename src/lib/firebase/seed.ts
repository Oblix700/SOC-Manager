


import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';
import { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd } from '../course-data';
import type { Course } from '../types';

/**
 * This script contains functions to seed the Firestore database with initial data.
 * It's designed to be run from the command line and checks for existing data
 * to avoid creating duplicates.
 */

const allCourses: Course[] = [
    { id: 'course-1', name: 'Professional Culinary Arts', courseTypeId: 'ct-1', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: ['enroll-1'] },
    { id: 'course-2', name: 'Artisan Bread Making', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: ['enroll-2'] },
    { id: 'course-3', name: 'Introduction to Pastry', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-2', 'user-3'], enrollmentIds: [] },
];

/**
 * Seeds course types into the 'course-types' collection.
 * It checks for existing course types by name (case-insensitive) to prevent duplicates.
 */
async function seedCourseTypes() {
    const courseTypesCollection = collection(db, 'course-types');
    const snapshot = await getDocs(courseTypesCollection);
    const existingCourseTypes = snapshot.docs.map(doc => doc.data().name.toLowerCase());

    console.log('Seeding course types...');

    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            try {
                await addDoc(courseTypesCollection, courseType);
                console.log(`Added course type: "${courseType.name}"`);
            } catch (error) {
                console.error(`Error adding course type "${courseType.name}":`, error);
            }
        } else {
            console.log(`Course type "${courseType.name}" already exists. Skipping.`);
        }
    }
    console.log('Course type seeding complete.');
}

/**
 * Seeds recipe categories into the 'recipe-categories' collection.
 * It checks for existing categories by name (case-insensitive) to prevent duplicates.
 */
async function seedRecipeCategories() {
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const snapshot = await getDocs(recipeCategoriesCollection);
    const existingCategories = snapshot.docs.map(doc => doc.data().name.toLowerCase());

    console.log('Seeding recipe categories...');
    for (const category of recipeCategoriesToAdd) {
        const categoryName = (category.name || (category as any).name_s).trim();
        if (!existingCategories.includes(categoryName.toLowerCase())) {
            try {
                await addDoc(recipeCategoriesCollection, { name: categoryName });
                console.log(`Added recipe category: "${categoryName}"`);
                existingCategories.push(categoryName.toLowerCase()); // Add to list to prevent re-adding in same run
            } catch (error) {
                console.error(`Error adding recipe category "${categoryName}":`, error);
            }
        } else {
            console.log(`Recipe category "${categoryName}" already exists. Skipping.`);
        }
    }
    console.log('Recipe category seeding complete.');
}

/**
 * Seeds recipes into the 'recipes' collection.
 * It checks for existing recipes by recipe number to prevent duplicates and links
 * them to the appropriate category.
 */
async function seedRecipes() {
    const recipesCollection = collection(db, 'recipes');
    const categoriesCollection = collection(db, 'recipe-categories');

    console.log('Seeding recipes...');

    for (const recipe of recipesToAdd) {
        const recipeName = recipe.name.trim();
        const recipeNumber = recipe.recipeNumber;
        const categoryName = recipe.categoryName.trim().replace(/_/g, ' ');

        // Check if recipe already exists by number
        const recipeQuery = query(recipesCollection, where('recipeNumber', '==', recipeNumber));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            // Find the category to link
            const categoryQuery = query(categoriesCollection, where('name', '==', categoryName));
            const categorySnapshot = await getDocs(categoryQuery);

            if (!categorySnapshot.empty) {
                const categoryDoc = categorySnapshot.docs[0];
                const categoryData = { id: categoryDoc.id, name: categoryDoc.data().name };

                const newRecipe = {
                    recipeNumber: recipeNumber,
                    name: recipeName,
                    description: `A delicious recipe for ${recipeName}. Method and other details to follow.`,
                    category: categoryData,
                    ingredients: [],
                    courseIds: [],
                    method: [],
                    notes: []
                };

                try {
                    await addDoc(recipesCollection, newRecipe);
                    console.log(`Added recipe #${recipeNumber}: "${recipeName}"`);
                } catch (error) {
                    console.error(`Error adding recipe "${recipeName}":`, error);
                }
            } else {
                console.log(`Category "${categoryName}" not found for recipe "${recipeName}". Skipping.`);
            }
        } else {
            console.log(`Recipe #${recipeNumber} "${recipeName}" already exists. Skipping.`);
        }
    }
    console.log('Recipe seeding complete.');
}

/**
 * Main function to run all seeding operations in sequence.
 */
async function seedAll() {
    await seedCourseTypes();
    await seedRecipeCategories();
    await seedRecipes();
}

seedAll().then(() => {
    console.log('All seeding complete.');
    process.exit(0);
}).catch(error => {
    console.error('An error occurred during seeding:', error);
    process.exit(1);
});
