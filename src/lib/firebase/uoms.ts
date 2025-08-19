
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
import type { UnitOfMeasure } from '../types';

const uomsCollection = collection(db, 'uoms');

// MOCK DATA FOR SEEDING
const allUOMs: Omit<UnitOfMeasure, 'id'>[] = [
    { name: 'Kilogram', abbreviation: 'kg' },
    { name: 'Gram', abbreviation: 'g' },
    { name: 'Liter', abbreviation: 'l' },
    { name: 'Milliliter', abbreviation: 'ml' },
    { name: 'Pieces', abbreviation: 'pcs' },
    { name: 'Each', abbreviation: 'each' },
    { name: 'Teaspoon', abbreviation: 'tsp' },
    { name: 'Tablespoon', abbreviation: 'tbsp' },
    { name: 'Cup', abbreviation: 'cup' },
    { name: 'Ounce', abbreviation: 'oz' },
    { name: 'Pound', abbreviation: 'lb' },
    { name: 'Bag', abbreviation: 'bag' },
    { name: 'Punnet', abbreviation: 'punnet' },
];

async function seedUoms() {
    console.log('Seeding UOMs...');
    const batch = writeBatch(db);
    allUOMs.forEach((uom) => {
        const docRef = doc(uomsCollection);
        batch.set(docRef, uom);
    });
    await batch.commit();
    console.log('UOMs seeded.');
}

export async function getUoms(): Promise<UnitOfMeasure[]> {
  const q = query(uomsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
      await seedUoms();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UnitOfMeasure));
  }
  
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
