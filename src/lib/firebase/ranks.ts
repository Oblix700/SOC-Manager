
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
import type { Rank } from '../types';

const ranksCollection = collection(db, 'ranks');

// MOCK DATA
const allRanks: Rank[] = [
    { id: 'rank-1', name: 'Mr' },
    { id: 'rank-2', name: 'Mrs' },
    { id: 'rank-3', name: 'Ms' },
    { id: 'rank-4', name: 'Dr' },
    { id: 'rank-5', name: 'Prof' },
    { id: 'rank-6', name: 'Chef' },
];

export async function getRanks(): Promise<Rank[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allRanks);
    }, 500);
  });
  /*
  const q = query(ranksCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rank));
  */
}

export async function addRank(rank: Omit<Rank, 'id'>): Promise<Rank> {
  const docRef = await addDoc(ranksCollection, rank);
  return { id: docRef.id, ...rank };
}

export async function updateRank(id: string, rank: Partial<Rank>): Promise<void> {
  const rankDoc = doc(db, 'ranks', id);
  await updateDoc(rankDoc, rank);
}

export async function deleteRank(id: string): Promise<void> {
  const rankDoc = doc(db, 'ranks', id);
  await deleteDoc(rankDoc);
}
