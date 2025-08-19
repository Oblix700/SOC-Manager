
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
import type { Rank } from '../types';

const ranksCollection = collection(db, 'ranks');

// MOCK DATA FOR SEEDING
const allRanks: Omit<Rank, 'id'>[] = [
    { name: 'Mr' },
    { name: 'Mrs' },
    { name: 'Ms' },
    { name: 'Dr' },
    { name: 'Prof' },
    { name: 'Chef' },
];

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
