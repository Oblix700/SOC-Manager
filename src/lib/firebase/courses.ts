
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
import type { Course } from '../types';

const coursesCollection = collection(db, 'courses');

// MOCK DATA FOR SEEDING
const allCourses: Omit<Course, 'id'>[] = [
    { name: 'Chef Course', courseTypeId: 'ct-3', programManagerId: 'user-1', facilitatorIds: ['user-2', 'user-3'], enrollmentIds: ['enroll-1'] },
    { name: 'Kitchen Hand Course', courseTypeId: 'ct-1', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: ['enroll-2'] },
    { name: 'Cook Course', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: [] },
    { name: 'Hospitality Manager Course', courseTypeId: 'ct-4', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: [] },
    { name: 'Ration Course', courseTypeId: 'ct-5', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: [] },
];

async function seedCourses() {
    console.log('Seeding courses...');
    const batch = writeBatch(db);
    allCourses.forEach((course) => {
        const docRef = doc(coursesCollection);
        batch.set(docRef, course);
    });
    await batch.commit();
    console.log('Courses seeded.');
}

export async function getCourses(): Promise<Course[]> {
  const q = query(coursesCollection, orderBy('name'));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
      await seedCourses();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
  }

  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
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
