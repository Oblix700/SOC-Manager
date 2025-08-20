

import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';
import { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd } from '../course-data';

/**
 * This function demonstrates how to safely import data.
 * It first fetches existing data to avoid creating duplicates.
 * You can adapt this pattern for your own data import needs.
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
