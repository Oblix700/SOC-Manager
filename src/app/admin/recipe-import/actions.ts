'use server';

import { collection, doc, query, where, getDocs, writeBatch } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import seedData from '../../../../scripts/seed-data.json';
import { Readable } from 'stream';
import type { Recipe, RecipeCategory } from '@/lib/types';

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

            const { recipesToAdd } = seedData as { recipesToAdd: any[] };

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
            
            const categoryMap = new Map(categoriesSnapshot.docs.map(doc => [doc.data().name.toLowerCase(), { id: doc.id, name: doc.data().name } as RecipeCategory]));
            
            pushToStream('Checking for existing recipes to prevent duplicates...');
            const recipeNumbersToImport = recipesForCourse.map((r: any) => r.recipeNumber);
            
            const deleteBatch = writeBatch(db);
            const recipeIdsToDelete = new Set<string>();

            // Firestore 'in' queries are limited to 30 values.
            for (let i = 0; i < recipeNumbersToImport.length; i += 30) {
                const chunk = recipeNumbersToImport.slice(i, i + 30);
                const deleteQuery = query(recipesCollection, where('recipeNumber', 'in', chunk));
                const existingRecipesSnapshot = await getDocs(deleteQuery);
                
                if (!existingRecipesSnapshot.empty) {
                    existingRecipesSnapshot.docs.forEach(doc => {
                        const existingRecipe = doc.data() as Recipe;
                        // Only delete if it belongs to the same course type
                        if (existingRecipe.courseTypeIds?.includes(courseTypeId)) {
                            if (!recipeIdsToDelete.has(doc.id)) {
                                deleteBatch.delete(doc.ref);
                                recipeIdsToDelete.add(doc.id);
                            }
                        }
                    });
                }
            }

            if (recipeIdsToDelete.size > 0) {
                await deleteBatch.commit();
                pushToStream(`  Deleted ${recipeIdsToDelete.size} existing recipes for this course to avoid duplicates.`);
            } else {
                pushToStream('  No existing recipes found for this course. Proceeding with fresh import.');
            }


            pushToStream(`Importing ${recipesForCourse.length} recipes...`);
            let addBatch = writeBatch(db);
            let operations = 0;
            let count = 0;

            for (const recipe of recipesForCourse) {
                const category = categoryMap.get(recipe.categoryName.toLowerCase());
                if (!category) {
                     pushToStream(`  [Warning] Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
                     continue;
                }

                const newRecipe: Omit<Recipe, 'id'> = {
                    recipeNumber: recipe.recipeNumber,
                    name: recipe.name,
                    description: recipe.description || `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
                    category: { id: category.id, name: category.name },
                    // The ingredient parser is simple for now, assuming text ingredients.
                    ingredients: recipe.ingredients.map((ing: any) => ({ text: ing.text })),
                    courseTypeIds: [courseTypeId],
                    method: recipe.method || [],
                    notes: recipe.notes || [],
                };
                
                const newRecipeRef = doc(collection(db, "recipes"));
                addBatch.set(newRecipeRef, newRecipe);
                operations++;
                count++;
                
                if(operations >= 400){
                    await addBatch.commit();
                    pushToStream(`  Committed batch of ${operations} recipes.`);
                    addBatch = writeBatch(db); // start a new batch
                    operations = 0;
                }
            }
            
            if (operations > 0) {
                 await addBatch.commit();
                 pushToStream(`  Committed final batch of ${operations} recipes.`);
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
