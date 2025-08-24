
'use server';

import { collection, addDoc, query, where, getDocs, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { promises as fs } from 'fs';
import path from 'path';
import type { Recipe, RecipeCategory, CourseType } from '@/lib/types';
import { Readable } from 'stream';

export async function importRecipesForCourse(courseName: string): Promise<ReadableStream<Uint8Array>> {
    const stream = new Readable({
        read() {}
    });

    const encoder = new TextEncoder();
    const pushToStream = (message: string) => {
        stream.push(encoder.encode(message + '\n'));
    };

    const runImport = async () => {
        try {
            pushToStream(`Starting import for course: "${courseName}"...`);

            // Read data from JSON file
            const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
            const jsonData = await fs.readFile(filePath, 'utf-8');
            const { recipesToAdd } = JSON.parse(jsonData);

            if (!recipesToAdd) {
                throw new Error('Could not find recipesToAdd in seed-data.json');
            }

            const recipesForCourse = recipesToAdd.filter((r: any) => r.courseName === courseName);

            if (recipesForCourse.length === 0) {
                pushToStream(`No recipes found for course "${courseName}" in the data file.`);
                stream.push(null);
                return;
            }
            
            pushToStream(`Found ${recipesForCourse.length} recipes for "${courseName}".`);

            const courseTypesCollection = collection(db, 'course-types');
            const recipeCategoriesCollection = collection(db, 'recipe-categories');
            const recipesCollection = collection(db, 'recipes');
            
            const [courseTypesSnapshot, categoriesSnapshot] = await Promise.all([
                getDocs(query(courseTypesCollection, where('name', '==', courseName))),
                getDocs(recipeCategoriesCollection)
            ]);

            if (courseTypesSnapshot.empty) {
                throw new Error(`Course type "${courseName}" not found in the database. Please ensure course types are seeded first.`);
            }
            const courseTypeId = courseTypesSnapshot.docs[0].id;
            
            const categoryMap = new Map(categoriesSnapshot.docs.map(doc => [doc.data().name, doc.id]));
            
            pushToStream('Checking for existing recipes to prevent duplicates...');
            const recipeNumbersToImport = recipesForCourse.map((r: any) => r.recipeNumber);
            const deleteQuery = query(recipesCollection, where('recipeNumber', 'in', recipeNumbersToImport));
            const existingRecipesSnapshot = await getDocs(deleteQuery);

            if (!existingRecipesSnapshot.empty) {
                const deleteBatch = writeBatch(db);
                existingRecipesSnapshot.docs.forEach(doc => deleteBatch.delete(doc.ref));
                await deleteBatch.commit();
                pushToStream(`  Deleted ${existingRecipesSnapshot.size} existing recipes to avoid duplicates.`);
            } else {
                pushToStream('  No existing recipes found. Proceeding with fresh import.');
            }

            pushToStream(`Importing ${recipesForCourse.length} recipes...`);
            let count = 0;
            for (const recipe of recipesForCourse) {
                const categoryId = categoryMap.get(recipe.categoryName);
                if (!categoryId) {
                     pushToStream(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
                     continue;
                }

                const categoryData = { id: categoryId, name: recipe.categoryName };
                const newRecipe = {
                    recipeNumber: recipe.recipeNumber,
                    name: recipe.name,
                    description: `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
                    category: categoryData,
                    ingredients: recipe.ingredients || [],
                    courseIds: [courseTypeId],
                    method: recipe.method || [],
                    notes: recipe.notes || [],
                };
                await addDoc(recipesCollection, newRecipe);
                count++;
                pushToStream(`  Added recipe #${recipe.recipeNumber}: "${recipe.name}"`);
            }

            pushToStream(`\nSuccessfully imported ${count} recipes for "${courseName}".`);

        } catch (e: any) {
            pushToStream(`\nERROR: ${e.message}`);
        } finally {
            stream.push(null); // End the stream
        }
    };

    runImport();

    return Readable.toWeb(stream) as ReadableStream<Uint8Array>;
}
