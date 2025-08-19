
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

// MOCK DATA
const allCourses: Course[] = [
    { id: 'course-1', name: 'Chef Course', courseTypeId: 'ct-3', programManagerId: 'user-1', facilitatorIds: ['user-2', 'user-3'], enrollmentIds: ['enroll-1'] },
    { id: 'course-2', name: 'Kitchen Hand Course', courseTypeId: 'ct-1', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: ['enroll-2'] },
    { id: 'course-3', name: 'Cook Course', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: [] },
    { id: 'course-4', name: 'Hospitality Manager Course', courseTypeId: 'ct-4', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: [] },
    { id: 'course-5', name: 'Ration Course', courseTypeId: 'ct-5', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: [] },
];

export async function getCourses(): Promise<Course[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allCourses);
    }, 500);
  });
  /*
  const q = query(coursesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
  */
}

export async function addCourse(course: Omit<Course, 'id' | 'enrollmentIds'>): Promise<Course> {
  const courseData = { ...course, enrollmentIds: [] };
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
