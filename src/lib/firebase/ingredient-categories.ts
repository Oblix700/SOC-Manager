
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
import type { IngredientCategory } from '../types';

const ingredientCategoriesCollection = collection(db, 'ingredient-categories');

export async function getIngredientCategories(): Promise<IngredientCategory[]> {
  const q = query(ingredientCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientCategory));
}

export async function addIngredientCategory(category: Omit<IngredientCategory, 'id'>): Promise<IngredientCategory> {
  const docRef = await addDoc(ingredientCategoriesCollection, category);
  return { id: docRef.id, ...category };
}

export async function updateIngredientCategory(id: string, category: Partial<IngredientCategory>): Promise<void> {
  const categoryDoc = doc(db, 'ingredient-categories', id);
  await updateDoc(categoryDoc, category);
}

export async function deleteIngredientCategory(id: string): Promise<void> {
  const categoryDoc = doc(db, 'ingredient-categories', id);
  await deleteDoc(categoryDoc);
}
