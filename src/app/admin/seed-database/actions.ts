
'use server';

import { collection, addDoc, getDocs, query, where, writeBatch, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { promises as fs } from 'fs';
import path from 'path';

// Helper function to read the JSON data file
async function getSeedData() {
    const filePath = path.join(process.cwd(), 'src/lib/firebase/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(jsonData);
}


async function seedData(log: (message: string) => void) {
    const { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd } = await getSeedData();

    const courseTypesCollection = collection(db, 'course-types');
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const recipesCollection = collection(db, 'recipes');
    
    // Clear existing recipes to ensure a fresh start as requested
    log('Clearing existing recipes...');
    const existingRecipesSnapshot = await getDocs(recipesCollection);
    if (!existingRecipesSnapshot.empty) {
        const deleteBatch = writeBatch(db);
        existingRecipesSnapshot.docs.forEach(doc => deleteBatch.delete(doc.ref));
        await deleteBatch.commit();
        log(`  Deleted ${existingRecipesSnapshot.size} old recipes.`);
    }

    // Seed Course Types
    log('Seeding course types...');
    const existingCourseTypes = (await getDocs(courseTypesCollection)).docs.map(doc => doc.data().name.toLowerCase());
    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            await addDoc(courseTypesCollection, courseType);
            log(`  Added course type: "${courseType.name}"`);
        }
    }
    
    // Get all course types to create a name->id map
    const allCourseTypesSnapshot = await getDocs(courseTypesCollection);
    const courseTypeMap = new Map(allCourseTypesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    log('Course Type Map created.');


    // Seed Recipe Categories
    log('Seeding recipe categories...');
    const existingRecipeCategories = (await getDocs(recipeCategoriesCollection)).docs.map(doc => doc.data().name.toLowerCase());
    for (const category of recipeCategoriesToAdd) {
        const categoryName = category.name.trim();
        if (!existingRecipeCategories.includes(categoryName.toLowerCase())) {
            await addDoc(recipeCategoriesCollection, { name: categoryName });
            log(`  Added recipe category: "${categoryName}"`);
        }
    }
    
    // Get all recipe categories to create a name->id map
    const allCategoriesSnapshot = await getDocs(recipeCategoriesCollection);
    const categoryMap = new Map(allCategoriesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
    log('Recipe Category Map created.');


    // Seed Recipes
    log('Seeding recipes...');
    for (const recipe of recipesToAdd) {
        const recipeQuery = query(recipesCollection, where('recipeNumber', '==', recipe.recipeNumber));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            const categoryId = categoryMap.get(recipe.categoryName);
            const courseId = courseTypeMap.get(recipe.courseName);
            
            if (categoryId) {
                const categoryData = { id: categoryId, name: recipe.categoryName };
                const newRecipe = {
                    recipeNumber: recipe.recipeNumber,
                    name: recipe.name,
                    description: `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
                    category: categoryData,
                    ingredients: [],
                    courseIds: courseId ? [courseId] : [], // Add the courseId if it exists
                    method: [],
                    notes: []
                };
                await addDoc(recipesCollection, newRecipe);
                log(`  Added recipe #${recipe.recipeNumber}: "${recipe.name}"`);
            } else {
                log(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
            }
        }
    }
    log('All seeding complete.');
}


export async function runSeed() {
  const stream = new ReadableStream({
    async start(controller) {
      const log = (message: string) => {
        controller.enqueue(new TextEncoder().encode(message + '\n'));
      };

      try {
        await seedData(log);
      } catch (e: any) {
        log(`SEEDING FAILED: ${e.message}`);
        console.error(e);
      } finally {
        controller.close();
      }
    },
  });

  return stream;
}
