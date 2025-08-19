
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

// MOCK DATA
const allUOMs: UnitOfMeasure[] = [
    { id: 'uom-1', name: 'Kilogram', abbreviation: 'kg' },
    { id: 'uom-2', name: 'Gram', abbreviation: 'g' },
    { id: 'uom-3', name: 'Liter', abbreviation: 'l' },
    { id: 'uom-4', name: 'Milliliter', abbreviation: 'ml' },
    { id: 'uom-5', name: 'Pieces', abbreviation: 'pcs' },
    { id: 'uom-6', name: 'Each', abbreviation: 'each' },
    { id: 'uom-7', name: 'Teaspoon', abbreviation: 'tsp' },
    { id: 'uom-8', name: 'Tablespoon', abbreviation: 'tbsp' },
    { id: 'uom-9', name: 'Cup', abbreviation: 'cup' },
    { id: 'uom-10', name: 'Ounce', abbreviation: 'oz' },
    { id: 'uom-11', name: 'Pound', abbreviation: 'lb' },
    { id: 'uom-12', name: 'Bag', abbreviation: 'bag' },
    { id: 'uom-13', name: 'Punnet', abbreviation: 'punnet' },
];

export async function getUoms(): Promise<UnitOfMeasure[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allUOMs);
    }, 500);
  });
  /*
  const q = query(uomsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UnitOfMeasure));
  */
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
