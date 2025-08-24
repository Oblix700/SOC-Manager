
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
import type { Course } from '../types';

const coursesCollection = collection(db, 'courses');

export async function getCourses(): Promise<Course[]> {
  const q = query(coursesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
}

export async function addCourse(course: Omit<Course, 'id' | 'enrollmentIds' | 'assessmentIds'>): Promise<Course> {
  const courseData = { ...course, enrollmentIds: [], assessmentIds: [] };
  const docRef = await addDoc(coursesCollection, courseData);
  return { id: docRef.id, ...courseData };
}

export async function updateCourse(id: string, course: Partial<Course>): Promise<void> {
  const courseDoc = doc(db, 'courses', id);
  await updateDoc(courseDoc, course);
}

export async function deleteCourse(id: string): Promise<void> {
  const courseDoc = doc(db, 'courses', id);
  await deleteDoc(courseDoc);
}
