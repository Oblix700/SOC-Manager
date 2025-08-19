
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
import type { RecipeCategory } from '../types';

const recipeCategoriesCollection = collection(db, 'recipe-categories');

export async function getRecipeCategories(): Promise<RecipeCategory[]> {
  const q = query(recipeCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecipeCategory));
}

export async function addRecipeCategory(category: Omit<RecipeCategory, 'id'>): Promise<RecipeCategory> {
  const docRef = await addDoc(recipeCategoriesCollection, category);
  return { id: docRef.id, ...category };
}

export async function updateRecipeCategory(id: string, category: Partial<RecipeCategory>): Promise<void> {
  const categoryDoc = doc(db, 'recipe-categories', id);
  await updateDoc(categoryDoc, category);
}

export async function deleteRecipeCategory(id: string): Promise<void> {
  const categoryDoc = doc(db, 'recipe-categories', id);
  await deleteDoc(categoryDoc);
}

    