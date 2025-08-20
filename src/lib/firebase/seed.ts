
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase';

const courseTypesToAdd = [
    { name: 'Kitchen Hand Course', description: 'Basic culinary skills for kitchen assistants.' },
    { name: 'Chef Course', description: 'Advanced culinary training for aspiring chefs.' },
    { name: 'Cook Course', description: 'Intermediate culinary training for cooks.' },
];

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
    console.log('Seeding complete.');
}

seedCourseTypes().then(() => {
    process.exit(0);
}).catch(error => {
    console.error('An error occurred during seeding:', error);
    process.exit(1);
});
