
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

// MOCK DATA
const allRecipeCategories: RecipeCategory[] = [
  { id: 'cat-1', name: 'Main Course' },
  { id: 'cat-2', name: 'Dessert' },
  { id: 'cat-3', name: 'Appetizer' },
  { id: 'cat-4', name: 'Salad' },
  { id: 'cat-5', name: 'Soup' },
  { id: 'cat-6', name: 'Breakfast' },
  { id: 'cat-7', name: 'Side Dish' },
  { id: 'cat-8', name: 'Bakery' },
  { id: 'cat-9', name: 'Sauce' },
];


export async function getRecipeCategories(): Promise<RecipeCategory[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allRecipeCategories);
    }, 500);
  });
  /*
  const q = query(recipeCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecipeCategory));
  */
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
