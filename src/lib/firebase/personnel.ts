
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
import type { Enrollment, Personnel, Rank } from '../types';

const personnelCollection = collection(db, 'personnel');

// MOCK DATA
const allPersonnel: Personnel[] = [
    { id: 'user-1', forceNumber: '1001', rank: 'Chef', initials: 'J', surname: 'Oliver', email: 'joliver@test.com', role: 'Program Manager' },
    { id: 'user-2', forceNumber: '1002', rank: 'Chef', initials: 'G', surname: 'Ramsay', email: 'gramsay@test.com', role: 'Facilitator' },
    { id: 'user-3', forceNumber: '1003', rank: 'Chef', initials: 'N', surname: 'Lawson', email: 'nlawson@test.com', role: 'Facilitator' },
    { id: 'user-4', forceNumber: 'S001', rank: 'Mr', initials: 'A', surname: 'Student', email: 'astudent@test.com', role: 'Student' },
    { id: 'user-5', forceNumber: 'S002', rank: 'Ms', initials: 'B', surname: 'Learner', email: 'blearner@test.com', role: 'Student' },
    { id: 'user-6', forceNumber: '999', rank: 'Mr', initials: 'A', surname: 'Developer', email: 'dev@test.com', role: 'Developer' },
    { id: 'user-7', forceNumber: '1', rank: 'Mr', initials: 'I', surname: 'Principal', email: 'principal@test.com', role: 'Principal' },
];

const allEnrollments: Enrollment[] = [
    { id: 'enroll-1', studentId: 'user-4', courseId: 'course-1', studentCourseNumber: 'PCA-2024-001', results: [{ examName: 'Mid-term Practical', score: 88 }] },
    { id: 'enroll-2', studentId: 'user-5', courseId: 'course-2', studentCourseNumber: 'ABM-2024-001', results: [] },
];

const allRanks: Rank[] = [
    { id: 'rank-1', name: 'Mr' },
    { id: 'rank-2', name: 'Mrs' },
    { id: 'rank-3', name: 'Ms' },
    { id: 'rank-4', name: 'Dr' },
    { id: 'rank-5', name: 'Prof' },
    { id: 'rank-6', name: 'Chef' },
];

export async function getPersonnel(): Promise<Personnel[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allPersonnel);
    }, 500);
  });
  /*
  const q = query(personnelCollection, orderBy('surname'), orderBy('initials'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Personnel));
  */
}

export async function getRanks(): Promise<Rank[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allRanks);
    }, 500);
  });
}

export async function getEnrollments(): Promise<Enrollment[]> {
    return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allEnrollments);
    }, 500);
  });
}


export async function addPersonnel(person: Omit<Personnel, 'id'>): Promise<Personnel> {
  const docRef = await addDoc(personnelCollection, person);
  return { id: docRef.id, ...person };
}

export async function updatePersonnel(id: string, person: Partial<Personnel>): Promise<void> {
  const personDoc = doc(db, 'personnel', id);
  await updateDoc(personDoc, person);
}

export async function deletePersonnel(id: string): Promise<void> {
  const personDoc = doc(db, 'personnel', id);
  await deleteDoc(personDoc);
}
