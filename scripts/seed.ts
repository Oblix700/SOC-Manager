/**
 * To run this script, use the command:
 * npm run db:seed
 */
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, CollectionReference, WriteBatch, doc } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { promises as fs } from 'fs';
import path from 'path';
import type { Recipe, RecipeCategory } from './types'; // Using a local type definition for the script

// --- IMPORTANT ---
// This script uses the Firebase Admin SDK.
// Ensure your .env file has the FIREBASE_SERVICE_ACCOUNT variable set.
// ---

if (!process.env.FIREBASE_SERVICE_ACCOUNT) {
    console.error('ERROR: FIREBASE_SERVICE_ACCOUNT environment variable not set.');
    process.exit(1);
}

try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    initializeApp({
        credential: cert(serviceAccount)
    });
} catch (error: any) {
    console.error('Failed to initialize Firebase Admin SDK. Please ensure your FIREBASE_SERVICE_ACCOUNT JSON is correct.');
    console.error('Error details:', error.message);
    process.exit(1);
}

const db = getFirestore();
const auth = getAuth();

const BATCH_SIZE = 400; // Firestore batch limit is 500 operations

async function seedCollection(collectionName: string, data: any[], keyField: string = 'name') {
    console.log(`Seeding collection: "${collectionName}"...`);
    const collectionRef = db.collection(collectionName);
    const existingDocsSnapshot = await collectionRef.get();
    const existingKeys = new Set(existingDocsSnapshot.docs.map(doc => doc.data()[keyField]?.toLowerCase()));

    let batch = db.batch();
    let operations = 0;
    let newDocsCount = 0;

    const commitBatch = async (currentBatch: WriteBatch) => {
        await currentBatch.commit();
        return db.batch();
    };

    for (const item of data) {
        if (!existingKeys.has(item[keyField].toLowerCase())) {
            const docRef = collectionRef.doc();
            batch.set(docRef, item);
            operations++;
            newDocsCount++;

            if (operations >= BATCH_SIZE) {
                console.log(`  Committing batch of ${operations} documents...`);
                batch = await commitBatch(batch);
                operations = 0;
            }
        }
    }

    if (operations > 0) {
        console.log(`  Committing final batch of ${operations} documents...`);
        await commitBatch(batch);
    }
    
    console.log(`  Added ${newDocsCount} new documents to "${collectionName}". ${existingKeys.size} documents already existed.`);
}

async function clearCollection(collectionName: string) {
    console.log(`Clearing collection: "${collectionName}"...`);
    const collectionRef = db.collection(collectionName);
    const snapshot = await collectionRef.limit(BATCH_SIZE).get();
    
    if (snapshot.empty) {
        console.log(`  Collection "${collectionName}" is already empty.`);
        return;
    }

    let deletedCount = 0;
    while (!snapshot.empty) {
        let batch = db.batch();
        snapshot.docs.forEach(doc => batch.delete(doc.ref));
        await batch.commit();
        deletedCount += snapshot.size;
        console.log(`  Deleted ${deletedCount} documents...`);
        
        // Fetch the next batch
        const nextSnapshot = await collectionRef.limit(BATCH_SIZE).get();
        if (nextSnapshot.empty) break;
    }
    console.log(`  Finished clearing "${collectionName}". Deleted ${deletedCount} documents.`);
}

async function seedDatabase() {
    console.log('Starting database seed process using Admin SDK...');
    
    // Clear existing recipes and assessments for a clean slate
    await clearCollection('recipes');
    await clearCollection('assessments');

    // Seed Ranks
    const ranks = [
      { name: "Mr", order: 0 }, { name: "Mrs", order: 1 }, { name: "Ms", order: 2 }, 
      { name: "Student", order: 3 }, { name: "Facilitator", order: 4 }, { name: "Admin", order: 5 }
    ];
    await seedCollection('ranks', ranks);

    // Seed UOMs
    const uoms = [
      { name: "Kilogram", abbreviation: "kg" }, { name: "Gram", abbreviation: "g" },
      { name: "Liter", abbreviation: "l" }, { name: "Milliliter", abbreviation: "ml" },
      { name: "Each", abbreviation: "each" }, { name: "Pieces", abbreviation: "pcs" },
      { name: "Teaspoon", abbreviation: "tsp" }, { name: "Tablespoon", abbreviation: "tbsp" },
      { name: "Cup", abbreviation: "cup" }, { name: "Pinch", abbreviation: "pinch" }
    ];
    await seedCollection('uoms', uoms, 'abbreviation');

    // Seed Ingredient Categories
    const ingredientCategories = [
        { name: "Produce" }, { name: "Meat & Poultry" }, { name: "Seafood" }, { name: "Dairy & Eggs" },
        { name: "Bakery & Breads" }, { name: "Pantry Staples" }, { name: "Spices & Seasonings" },
        { name: "Oils & Vinegars" }, { name: "Beverages" }, { name: "Canned Goods" }
    ];
    await seedCollection('ingredient-categories', ingredientCategories);
    
    // Seed an Admin user if one doesn't exist
    const adminEmail = "admin@schoolofcookery.com";
    try {
        await auth.getUserByEmail(adminEmail);
        console.log(`Admin user ${adminEmail} already exists.`);
    } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
            console.log(`Creating admin user: ${adminEmail}`);
            const userRecord = await auth.createUser({
                email: adminEmail,
                password: "password", // Advise user to change this immediately
                displayName: "Admin User",
                emailVerified: true,
            });
            await auth.setCustomUserClaims(userRecord.uid, { role: 'Main Admin' });
            
            const adminPersonnel = {
                forceNumber: 'ADMIN01',
                rank: 'Admin',
                initials: 'A',
                surname: 'User',
                email: adminEmail,
                role: 'Main Admin',
            };
            await db.collection('personnel').doc(userRecord.uid).set(adminPersonnel);
            console.log("Admin user created. IMPORTANT: Please log in and change the default password ('password').");
        }
    }

    // Now seed data from the JSON file
    const filePath = path.join(process.cwd(), 'scripts/seed-data.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const { courseTypesToAdd, recipeCategoriesToAdd, recipesToAdd } = JSON.parse(jsonData);

    await seedCollection('course-types', courseTypesToAdd.map((ct: any, index: number) => ({...ct, order: index})));
    await seedCollection('recipe-categories', recipeCategoriesToAdd);
    
    console.warn("\nSkipping automated import of Recipes and Courses in this script.");
    console.warn("Please use the 'Admin -> Recipe Importer' and 'Admin -> Courses' pages in the UI to populate this data.");

    console.log('\nBase data seeding completed successfully!');
}

seedDatabase().catch(e => {
  console.error("\n--- SEEDING FAILED ---");
  console.error(e);
  process.exit(1);
});
