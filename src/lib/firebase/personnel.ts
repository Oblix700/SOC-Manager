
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
import type { Personnel } from '../types';

const personnelCollection = collection(db, 'personnel');

export async function getPersonnel(): Promise<Personnel[]> {
  const q = query(personnelCollection, orderBy('surname'), orderBy('initials'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Personnel));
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

    