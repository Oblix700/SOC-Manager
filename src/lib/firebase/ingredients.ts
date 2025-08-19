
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
import type { IngredientAdmin } from '../types';

const ingredientsCollection = collection(db, 'ingredients');

// MOCK DATA
const allIngredients: IngredientAdmin[] = [
    { id: 'ing-beef', name: 'Beef Chuck', categoryId: 'ing-cat-2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-carrot', name: 'Carrot', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }, { size: 1, uom: 'bag', remarks: '500g bag' }] },
    { id: 'ing-potato', name: 'Potato', categoryId: 'ing-cat-1', packSizes: [{ size: 5, uom: 'kg' }, { size: 1, uom: 'each' }] },
    { id: 'ing-onion', name: 'Onion', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }, { size: 1, uom: 'each' }] },
    { id: 'ing-beef-stock', name: 'Beef Stock', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'l' }] },
    { id: 'ing-chocolate', name: 'Dark Chocolate', categoryId: 'ing-cat-6', packSizes: [{ size: 200, uom: 'g' }] },
    { id: 'ing-butter', name: 'Unsalted Butter', categoryId: 'ing-cat-4', packSizes: [{ size: 250, uom: 'g' }] },
    { id: 'ing-egg', name: 'Egg', categoryId: 'ing-cat-4', packSizes: [{ size: 12, uom: 'pcs' }] },
    { id: 'ing-sugar', name: 'Caster Sugar', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-flour', name: 'All-Purpose Flour', categoryId: 'ing-cat-5', packSizes: [{ size: 1.5, uom: 'kg' }] },
    { id: 'ing-baguette', name: 'Baguette', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-garlic', name: 'Garlic', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }, { size: 250, uom: 'g' }] },
    { id: 'ing-parsley', name: 'Parsley', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'punnet' }] },
    { id: 'ing-chicken-breast', name: 'Chicken Breast', categoryId: 'ing-cat-2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-lettuce', name: 'Romaine Lettuce', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-parmesan', name: 'Parmesan Cheese', categoryId: 'ing-cat-4', packSizes: [{ size: 200, uom: 'g' }] },
    { id: 'ing-croutons', name: 'Croutons', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'bag' }] },
    { id: 'ing-lemon', name: 'Lemon', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-olive-oil', name: 'Olive Oil', categoryId: 'ing-cat-6', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'ing-tomato', name: 'Tomatoes', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-veg-stock', name: 'Vegetable Stock', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'l' }] },
    { id: 'ing-cream', name: 'Heavy Cream', categoryId: 'ing-cat-4', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'ing-bread', name: 'Sourdough Bread', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-milk', name: 'Milk', categoryId: 'ing-cat-4', packSizes: [{ size: 2, uom: 'l' }] },
    { id: 'ing-asparagus', name: 'Asparagus', categoryId: 'ing-cat-1', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'ing-salt', name: 'Salt', categoryId: 'ing-cat-7', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-pepper', name: 'Black Pepper', categoryId: 'ing-cat-7', packSizes: [{ size: 100, uom: 'g' }] },
    { id: 'ing-spaghetti', name: 'Spaghetti', categoryId: 'ing-cat-5', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'ing-pancetta', name: 'Pancetta', categoryId: 'ing-cat-2', packSizes: [{ size: 150, uom: 'g' }] },
    { id: 'ing-apple', name: 'Cooking Apples', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-oats', name: 'Rolled Oats', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-basil', name: 'Fresh Basil', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'punnet' }] },
];

export async function getIngredients(): Promise<IngredientAdmin[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allIngredients);
    }, 500);
  });
  /*
  const q = query(ingredientsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientAdmin));
  */
}

export async function addIngredient(ingredient: Omit<IngredientAdmin, 'id'>): Promise<IngredientAdmin> {
  const docRef = await addDoc(ingredientsCollection, ingredient);
  return { id: docRef.id, ...ingredient };
}

export async function updateIngredient(id: string, ingredient: Partial<IngredientAdmin>): Promise<void> {
  const ingredientDoc = doc(db, 'ingredients', id);
  await updateDoc(ingredientDoc, ingredient);
}

export async function deleteIngredient(id: string): Promise<void> {
  const ingredientDoc = doc(db, 'ingredients', id);
  await deleteDoc(ingredientDoc);
}
