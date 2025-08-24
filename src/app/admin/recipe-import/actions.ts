
'use server';

import { collection, addDoc, query, where, getDocs, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import seedData from '../../../../scripts/seed-data.json';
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
            pushToStream(`Requesting import for course: "${courseName}"...`);
            pushToStream(`Starting import for course: "${courseName}"...`);

            const { recipesToAdd } = seedData;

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
            
            const deleteBatch = writeBatch(db);
            const recipeIdsToDelete = new Set<string>();

            for (let i = 0; i < recipeNumbersToImport.length; i += 30) {
                const chunk = recipeNumbersToImport.slice(i, i + 30);
                const deleteQuery = query(recipesCollection, where('recipeNumber', 'in', chunk));
                const existingRecipesSnapshot = await getDocs(deleteQuery);
                
                if (!existingRecipesSnapshot.empty) {
                    existingRecipesSnapshot.docs.forEach(doc => {
                        if (!recipeIdsToDelete.has(doc.id)) {
                            deleteBatch.delete(doc.ref);
                            recipeIdsToDelete.add(doc.id);
                        }
                    });
                }
            }

            if (recipeIdsToDelete.size > 0) {
                await deleteBatch.commit();
                pushToStream(`  Deleted ${recipeIdsToDelete.size} existing recipes to avoid duplicates.`);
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
                    description: recipe.description || `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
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
            console.error(e);
            pushToStream(`\nERROR: ${e.message}`);
        } finally {
            stream.push(null); // End the stream
        }
    };

    runImport();

    return Readable.toWeb(stream) as ReadableStream<Uint8Array>;
}
