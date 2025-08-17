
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
import type { UnitOfMeasure } from '../types';

const uomsCollection = collection(db, 'uoms');

export async function getUoms(): Promise<UnitOfMeasure[]> {
  const q = query(uomsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UnitOfMeasure));
}

export async function addUom(uom: Omit<UnitOfMeasure, 'id'>): Promise<UnitOfMeasure> {
  const docRef = await addDoc(uomsCollection, uom);
  return { id: docRef.id, ...uom };
}

export async function updateUom(id: string, uom: Partial<UnitOfMeasure>): Promise<void> {
  const uomDoc = doc(db, 'uoms', id);
  await updateDoc(uomDoc, uom);
}

export async function deleteUom(id: string): Promise<void> {
  const uomDoc = doc(db, 'uoms', id);
  await deleteDoc(uomDoc);
}
