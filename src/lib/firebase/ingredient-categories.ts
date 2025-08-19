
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

// MOCK DATA
const allIngredientCategories: IngredientCategory[] = [
    { id: 'ing-cat-1', name: 'Produce' },
    { id: 'ing-cat-2', name: 'Meat & Poultry' },
    { id: 'ing-cat-3', name: 'Seafood' },
    { id: 'ing-cat-4', name: 'Dairy & Eggs' },
    { id: 'ing-cat-5', name: 'Bakery & Grains' },
    { id: 'ing-cat-6', name: 'Pantry' },
    { id: 'ing-cat-7', name: 'Spices & Seasonings' },
];

export async function getIngredientCategories(): Promise<IngredientCategory[]> {
   // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
   return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allIngredientCategories);
    }, 500);
  });
  /*
  const q = query(ingredientCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientCategory));
  */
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
