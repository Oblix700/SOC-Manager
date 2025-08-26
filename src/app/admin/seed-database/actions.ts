
'use server';

import { collection, getDocs, addDoc, writeBatch, query, where, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import seedData from '../../../../scripts/seed-data.json';
import { Readable } from 'stream';
import type { Assessment, Recipe } from '@/lib/types';


export async function runSeed(): Promise<ReadableStream<Uint8Array>> {
    const stream = new Readable({
        read() {}
    });

    const encoder = new TextEncoder();
    const pushToStream = (message: string) => {
        stream.push(encoder.encode(message + '\n'));
    };

    const runImport = async () => {
        try {
            const { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd, assessmentsToAdd } = seedData;

            const courseTypesCollection = collection(db, 'course-types');
            const recipeCategoriesCollection = collection(db, 'recipe-categories');
            const recipesCollection = collection(db, 'recipes');
            const assessmentsCollection = collection(db, 'assessments');
            const coursesCollection = collection(db, 'courses');

            // 1. Seed Course Types and Recipe Categories
            pushToStream('Seeding course types and recipe categories...');
            let setupBatch = writeBatch(db);
            const existingCourseTypes = new Map((await getDocs(courseTypesCollection)).docs.map(d => [d.data().name.toLowerCase(), d.id]));
            const existingRecipeCategories = new Map((await getDocs(recipeCategoriesCollection)).docs.map(d => [d.data().name.toLowerCase(), d.id]));

            for (const courseType of courseTypesToAdd) {
                if (!existingCourseTypes.has(courseType.name.toLowerCase())) {
                    const courseTypeRef = doc(courseTypesCollection);
                    setupBatch.set(courseTypeRef, courseType);
                    pushToStream(`  Queueing course type: "${courseType.name}"`);
                }
            }
            for (const category of recipeCategoriesToAdd) {
                if (!existingRecipeCategories.has(category.name.toLowerCase())) {
                    const categoryRef = doc(recipeCategoriesCollection);
                    setupBatch.set(categoryRef, { name: category.name.trim() });
                    pushToStream(`  Queueing recipe category: "${category.name}"`);
                }
            }
            await setupBatch.commit();
            pushToStream('Finished seeding course types and recipe categories.');

            // 2. Clear existing dependent data
            pushToStream('Clearing existing recipes and assessments...');
            let deleteBatch = writeBatch(db);
            const [existingRecipes, existingAssessments] = await Promise.all([
                getDocs(recipesCollection),
                getDocs(assessmentsCollection)
            ]);
            existingRecipes.forEach(doc => deleteBatch.delete(doc.ref));
            existingAssessments.forEach(doc => deleteBatch.delete(doc.ref));
            await deleteBatch.commit();
            pushToStream(`  Deleted ${existingRecipes.size} recipes and ${existingAssessments.size} assessments.`);

            // 3. Fetch reference data
            pushToStream('Fetching reference data...');
            const [allCoursesSnapshot, allCourseTypesSnapshot, allCategoriesSnapshot] = await Promise.all([
                getDocs(coursesCollection),
                getDocs(courseTypesCollection),
                getDocs(recipeCategoriesCollection)
            ]);
            const courseMapByName = new Map(allCoursesSnapshot.docs.map(d => [d.data().name, d.ref]));
            const courseTypeMapByName = new Map(allCourseTypesSnapshot.docs.map(d => [d.data().name, d.id]));
            const categoryMapByName = new Map(allCategoriesSnapshot.docs.map(d => [d.data().name, d.id]));
            pushToStream('Reference maps created.');

            // 4. Seed Assessments and Recipes
            let mainBatch = writeBatch(db);
            
            // Assessments
            pushToStream('Queueing assessments for creation...');
            const courseToAssessmentsMap = new Map<string, string[]>();
            for (const assessment of assessmentsToAdd) {
                const courseRef = courseMapByName.get(assessment.courseName);
                if (courseRef) {
                    const newAssessmentRef = doc(assessmentsCollection);
                    const assessmentData: Omit<Assessment, 'id'> = {
                        name: assessment.name,
                        type: assessment.type as any,
                        maxScore: assessment.maxScore,
                        courseId: courseRef.id,
                    };
                    mainBatch.set(newAssessmentRef, assessmentData);
                    
                    if (!courseToAssessmentsMap.has(courseRef.id)) {
                        courseToAssessmentsMap.set(courseRef.id, []);
                    }
                    courseToAssessmentsMap.get(courseRef.id)!.push(newAssessmentRef.id);
                }
            }
            
            // Link Assessments to Courses
            courseToAssessmentsMap.forEach((assessmentIds, courseId) => {
                const courseRef = doc(db, 'courses', courseId);
                mainBatch.update(courseRef, { assessmentIds });
                pushToStream(`  Queueing link of ${assessmentIds.length} assessments to course ID ${courseId}.`);
            });

            // Recipes
            pushToStream('Queueing recipes for creation...');
            for (const recipe of recipesToAdd) {
                const categoryId = categoryMapByName.get(recipe.categoryName);
                const courseTypeId = courseTypeMapByName.get(recipe.courseName);

                if (!categoryId || !courseTypeId) {
                     pushToStream(`  [Warning] Missing category or course type for recipe "${recipe.name}". Skipping.`);
                     continue;
                }
                
                const newRecipeRef = doc(recipesCollection);
                const newRecipeData: Omit<Recipe, 'id'> = {
                    recipeNumber: recipe.recipeNumber,
                    name: recipe.name,
                    description: recipe.description || `A delicious recipe for ${recipe.name}.`,
                    category: { id: categoryId, name: recipe.categoryName },
                    ingredients: recipe.ingredients.map((ing: any) => ({ text: ing.text })),
                    courseIds: [courseTypeId],
                    method: recipe.method || [],
                    notes: recipe.notes || [],
                };
                mainBatch.set(newRecipeRef, newRecipeData);
            }
            
            // 5. Commit main batch
            pushToStream('Committing main batch of recipes and assessments...');
            await mainBatch.commit();
            pushToStream('Database seeding completed successfully!');

        } catch (e: any) {
            console.error(e);
            pushToStream(`\nERROR: ${e.message}`);
        } finally {
            stream.push(null);
        }
    };

    runImport();

    return Readable.toWeb(stream) as ReadableStream<Uint8Array>;
}
