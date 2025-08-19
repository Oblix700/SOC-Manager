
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

export async function getRanks(): Promise<Rank[]> {
  const q = query(ranksCollection, orderBy('name'));
  const snapshot = await getDocs(q);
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
