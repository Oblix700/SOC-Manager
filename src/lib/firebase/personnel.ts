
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
import type { Enrollment, Personnel, Rank } from '../types';

const personnelCollection = collection(db, 'personnel');
const enrollmentsCollection = collection(db, 'enrollments');
const ranksCollection = collection(db, 'ranks');

// MOCK DATA FOR SEEDING
const allPersonnel: Omit<Personnel, 'id'>[] = [
    { forceNumber: '1001', rank: 'Chef', initials: 'J', surname: 'Oliver', email: 'joliver@test.com', role: 'Program Manager' },
    { forceNumber: '1002', rank: 'Chef', initials: 'G', surname: 'Ramsay', email: 'gramsay@test.com', role: 'Facilitator' },
    { forceNumber: '1003', rank: 'Chef', initials: 'N', surname: 'Lawson', email: 'nlawson@test.com', role: 'Facilitator' },
    { forceNumber: 'S001', rank: 'Mr', initials: 'A', surname: 'Student', email: 'astudent@test.com', role: 'Student' },
    { forceNumber: 'S002', rank: 'Ms', initials: 'B', surname: 'Learner', email: 'blearner@test.com', role: 'Student' },
    { forceNumber: '999', rank: 'Mr', initials: 'A', surname: 'Developer', email: 'dev@test.com', role: 'Developer' },
    { forceNumber: '1', rank: 'Mr', initials: 'I', surname: 'Principal', email: 'principal@test.com', role: 'Principal' },
];

const allEnrollments: Omit<Enrollment, 'id'>[] = [
    { studentId: 'user-4', courseId: 'course-1', studentCourseNumber: 'PCA-2024-001', results: [{ examName: 'Mid-term Practical', score: 88 }] },
    { studentId: 'user-5', courseId: 'course-2', studentCourseNumber: 'ABM-2024-001', results: [] },
];

const allRanks: Omit<Rank, 'id'>[] = [
    { name: 'Mr' },
    { name: 'Mrs' },
    { name: 'Ms' },
    { name: 'Dr' },
    { name: 'Prof' },
    { name: 'Chef' },
];

async function seedPersonnel() {
    console.log('Seeding personnel...');
    const batch = writeBatch(db);
    allPersonnel.forEach((person) => {
        const docRef = doc(personnelCollection);
        batch.set(docRef, person);
    });
    await batch.commit();
    console.log('Personnel seeded.');
}

async function seedEnrollments() {
    console.log('Seeding enrollments...');
    const batch = writeBatch(db);
    allEnrollments.forEach((enrollment) => {
        const docRef = doc(enrollmentsCollection);
        batch.set(docRef, enrollment);
    });
    await batch.commit();
    console.log('Enrollments seeded.');
}

async function seedRanks() {
    console.log('Seeding ranks...');
    const batch = writeBatch(db);
    allRanks.forEach((rank) => {
        const docRef = doc(ranksCollection);
        batch.set(docRef, rank);
    });
    await batch.commit();
    console.log('Ranks seeded.');
}


export async function getPersonnel(): Promise<Personnel[]> {
  const q = query(personnelCollection, orderBy('surname'), orderBy('initials'));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
      await seedPersonnel();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Personnel));
  }

  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Personnel));
}

export async function getRanks(): Promise<Rank[]> {
    const q = query(ranksCollection, orderBy('name'));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        await seedRanks();
        const newSnapshot = await getDocs(q);
        return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rank));
    }
    
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rank));
}

export async function getEnrollments(): Promise<Enrollment[]> {
    const snapshot = await getDocs(enrollmentsCollection);

    if (snapshot.empty) {
        await seedEnrollments();
        const newSnapshot = await getDocs(enrollmentsCollection);
        return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Enrollment));
    }

    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Enrollment));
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
