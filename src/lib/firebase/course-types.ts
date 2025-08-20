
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

/**
 * Fetches all course types from Firestore, ordered by name.
 * @returns A promise that resolves to an array of course types.
 */
export async function getCourseTypes(): Promise<CourseType[]> {
  const q = query(courseTypesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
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
