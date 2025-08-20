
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
  getCountFromServer,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Rank } from '../types';

const ranksCollection = collection(db, 'ranks');

export async function getRanks(): Promise<Rank[]> {
  const q = query(ranksCollection, orderBy('order'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rank));
}

export async function addRank(rank: Omit<Rank, 'id' | 'order'>): Promise<Rank> {
  const snapshot = await getCountFromServer(ranksCollection);
  const newOrder = snapshot.data().count;
  const rankWithOrder = { ...rank, order: newOrder };

  const docRef = await addDoc(ranksCollection, rankWithOrder);
  return { id: docRef.id, ...rankWithOrder };
}

export async function updateRank(id: string, rank: Partial<Rank>): Promise<void> {
  const rankDoc = doc(db, 'ranks', id);
  await updateDoc(rankDoc, rank);
}

export async function deleteRank(id: string): Promise<void> {
  const rankDoc = doc(db, 'ranks', id);
  await deleteDoc(rankDoc);
  // Note: Re-ordering after deletion is handled on the client-side by calling batchUpdateRankOrder
}

export async function batchUpdateRankOrder(ranks: { id: string; order: number }[]): Promise<void> {
  const batch = writeBatch(db);
  ranks.forEach(rank => {
    const docRef = doc(db, 'ranks', rank.id);
    batch.update(docRef, { order: rank.order });
  });
  await batch.commit();
}
