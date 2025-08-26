
'use server';

import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '../firebase/firebase';
import type { RequirementList } from '../types';

const requirementsCollection = collection(db, 'requirements');

/**
 * Saves a generated requirement list to Firestore.
 * @param list - The requirement list object to save.
 * @returns The ID of the newly created document.
 */
export async function saveRequirementList(list: Omit<RequirementList, 'id' | 'createdAt'>): Promise<string> {
  const requirementData = {
    ...list,
    createdAt: Timestamp.now(),
  };
  const docRef = await addDoc(requirementsCollection, requirementData);
  return docRef.id;
}

/**
 * Fetches all saved requirement lists from Firestore, ordered by creation date descending.
 * @returns A promise that resolves to an array of requirement lists.
 */
export async function getSavedRequirementLists(): Promise<RequirementList[]> {
    const q = query(requirementsCollection, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            createdAt: (data.createdAt as Timestamp).toDate().toISOString(),
        } as RequirementList
    });
}
