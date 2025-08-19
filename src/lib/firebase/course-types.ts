
import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from './firebase';
import type { CourseType } from '../types';

const courseTypesCollection = collection(db, 'course-types');

// MOCK DATA
const allCourseTypes: CourseType[] = [
    { id: 'ct-1', name: 'Kitchen Hand Course', description: 'Basic skills for kitchen assistants.' },
    { id: 'ct-2', name: 'Cook Course', description: 'Intermediate culinary skills course.' },
    { id: 'ct-3', name: 'Chef Course', description: 'Advanced culinary arts program for professional chefs.' },
    { id: 'ct-4', name: 'Hospitality Manager Course', description: 'Management skills for the hospitality industry.' },
    { id: 'ct-5', name: 'Ration Course', description: 'Specialized course on ration planning and preparation.' },
];

export async function getCourseTypes(): Promise<CourseType[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allCourseTypes);
    }, 500);
  });
  /*
  const q = query(courseTypesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CourseType));
  */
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
