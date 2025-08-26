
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
import type { IngredientAdmin } from '../types';

const ingredientsCollection = collection(db, 'ingredients');

export async function getIngredients(): Promise<IngredientAdmin[]> {
  const q = query(ingredientsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientAdmin));
}

export async function addIngredient(ingredient: Omit<IngredientAdmin, 'id'>): Promise<IngredientAdmin> {
  const docRef = await addDoc(ingredientsCollection, ingredient);
  return { id: docRef.id, ...ingredient };
}

export async function updateIngredient(id: string, ingredient: Partial<Omit<IngredientAdmin, 'id' | 'name' | 'categoryId' | 'packSizes'>>): Promise<void> {
  const ingredientDoc = doc(db, 'ingredients', id);
  await updateDoc(ingredientDoc, ingredient);
}

export async function deleteIngredient(id: string): Promise<void> {
  const ingredientDoc = doc(db, 'ingredients', id);
  await deleteDoc(ingredientDoc);
}
