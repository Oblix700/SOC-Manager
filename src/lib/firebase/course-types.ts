
import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  getCountFromServer,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import type { CourseType } from '../types';

const courseTypesCollection = collection(db, 'course-types');

/**
 * Fetches all course types from Firestore, ordered by name.
 * @returns A promise that resolves to an array of course types.
 */
export async function getCourseTypes(): Promise<CourseType[]> {
  const q = query(courseTypesCollection, orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CourseType));
}

export async function addCourseType(courseType: Omit<CourseType, 'id' | 'order'>): Promise<CourseType> {
  const snapshot = await getCountFromServer(courseTypesCollection);
  const newOrder = snapshot.data().count;
  const courseTypeWithOrder = { ...courseType, order: newOrder };

  const docRef = await addDoc(courseTypesCollection, courseTypeWithOrder);
  return { id: docRef.id, ...courseTypeWithOrder };
}

export async function updateCourseType(id: string, courseType: Partial<Omit<CourseType, 'id' | 'order'>>): Promise<void> {
  const courseTypeDoc = doc(db, 'course-types', id);
  await updateDoc(courseTypeDoc, courseType);
}

export async function deleteCourseType(id: string): Promise<void> {
  const courseTypeDoc = doc(db, 'course-types', id);
  await deleteDoc(courseTypeDoc);
}

export async function batchUpdateCourseTypeOrder(courseTypes: { id: string; order: number }[]): Promise<void> {
  const batch = writeBatch(db);
  courseTypes.forEach(courseType => {
    const docRef = doc(db, 'course-types', courseType.id);
    batch.update(docRef, { order: courseType.order });
  });
  await batch.commit();
}
