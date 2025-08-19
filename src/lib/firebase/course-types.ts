
import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import type { CourseType } from '../types';

const courseTypesCollection = collection(db, 'course-types');

// MOCK DATA FOR SEEDING
const allCourseTypes: Omit<CourseType, 'id'>[] = [
    { name: 'Kitchen Hand Course', description: 'Basic skills for kitchen assistants.' },
    { name: 'Cook Course', description: 'Intermediate culinary skills course.' },
    { name: 'Chef Course', description: 'Advanced culinary arts program for professional chefs.' },
    { name: 'Hospitality Manager Course', description: 'Management skills for the hospitality industry.' },
    { name: 'Ration Course', description: 'Specialized course on ration planning and preparation.' },
];

async function seedCourseTypes() {
    console.log('Seeding course types...');
    const batch = writeBatch(db);
    allCourseTypes.forEach((courseType) => {
        const docRef = doc(courseTypesCollection);
        batch.set(docRef, courseType);
    });
    await batch.commit();
    console.log('Course types seeded.');
}


export async function getCourseTypes(): Promise<CourseType[]> {
  const q = query(courseTypesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
      await seedCourseTypes();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CourseType));
  }
  
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CourseType));
}

export async function addCourseType(courseType: Omit<CourseType, 'id'>): Promise<CourseType> {
  const docRef = await addDoc(courseTypesCollection, courseType);
  return { id: docRef.id, ...courseType };
}

export async function updateCourseType(id: string, courseType: Partial<CourseType>): Promise<void> {
  const courseTypeDoc = doc(db, 'course-types', id);
  await updateDoc(courseTypeDoc, courseType);
}

export async function deleteCourseType(id: string): Promise<void> {
  const courseTypeDoc = doc(db, 'course-types', id);
  await deleteDoc(courseTypeDoc);
}
