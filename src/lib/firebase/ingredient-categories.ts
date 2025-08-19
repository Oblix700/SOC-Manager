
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
import type { IngredientCategory } from '../types';

const ingredientCategoriesCollection = collection(db, 'ingredient-categories');

// MOCK DATA FOR SEEDING
const allIngredientCategories: Omit<IngredientCategory, 'id'>[] = [
    { name: 'Produce' },
    { name: 'Meat & Poultry' },
    { name: 'Seafood' },
    { name: 'Dairy & Eggs' },
    { name: 'Bakery & Grains' },
    { name: 'Pantry' },
    { name: 'Spices & Seasonings' },
];

async function seedIngredientCategories() {
    console.log('Seeding ingredient categories...');
    const batch = writeBatch(db);
    allIngredientCategories.forEach((category) => {
        const docRef = doc(ingredientCategoriesCollection);
        batch.set(docRef, category);
    });
    await batch.commit();
    console.log('Ingredient categories seeded.');
}

export async function getIngredientCategories(): Promise<IngredientCategory[]> {
  const q = query(ingredientCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
      await seedIngredientCategories();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientCategory));
  }
  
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
