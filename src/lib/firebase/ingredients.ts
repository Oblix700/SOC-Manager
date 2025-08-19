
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

// MOCK DATA FOR SEEDING
const allIngredients: Omit<IngredientAdmin, 'id'>[] = [
    { name: 'Beef Chuck', categoryId: 'ing-cat-2', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'Carrot', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }, { size: 1, uom: 'bag', remarks: '500g bag' }] },
    { name: 'Potato', categoryId: 'ing-cat-1', packSizes: [{ size: 5, uom: 'kg' }, { size: 1, uom: 'each' }] },
    { name: 'Onion', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }, { size: 1, uom: 'each' }] },
    { name: 'Beef Stock', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'l' }] },
    { name: 'Dark Chocolate', categoryId: 'ing-cat-6', packSizes: [{ size: 200, uom: 'g' }] },
    { name: 'Unsalted Butter', categoryId: 'ing-cat-4', packSizes: [{ size: 250, uom: 'g' }] },
    { name: 'Egg', categoryId: 'ing-cat-4', packSizes: [{ size: 12, uom: 'pcs' }] },
    { name: 'Caster Sugar', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'All-Purpose Flour', categoryId: 'ing-cat-5', packSizes: [{ size: 1.5, uom: 'kg' }] },
    { name: 'Baguette', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'each' }] },
    { name: 'Garlic', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }, { size: 250, uom: 'g' }] },
    { name: 'Parsley', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'punnet' }] },
    { name: 'Chicken Breast', categoryId: 'ing-cat-2', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'Romaine Lettuce', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }] },
    { name: 'Parmesan Cheese', categoryId: 'ing-cat-4', packSizes: [{ size: 200, uom: 'g' }] },
    { name: 'Croutons', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'bag' }] },
    { name: 'Lemon', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }] },
    { name: 'Olive Oil', categoryId: 'ing-cat-6', packSizes: [{ size: 500, uom: 'ml' }] },
    { name: 'Tomatoes', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'Vegetable Stock', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'l' }] },
    { name: 'Heavy Cream', categoryId: 'ing-cat-4', packSizes: [{ size: 500, uom: 'ml' }] },
    { name: 'Sourdough Bread', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'each' }] },
    { name: 'Milk', categoryId: 'ing-cat-4', packSizes: [{ size: 2, uom: 'l' }] },
    { name: 'Asparagus', categoryId: 'ing-cat-1', packSizes: [{ size: 500, uom: 'g' }] },
    { name: 'Salt', categoryId: 'ing-cat-7', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'Black Pepper', categoryId: 'ing-cat-7', packSizes: [{ size: 100, uom: 'g' }] },
    { name: 'Spaghetti', categoryId: 'ing-cat-5', packSizes: [{ size: 500, uom: 'g' }] },
    { name: 'Pancetta', categoryId: 'ing-cat-2', packSizes: [{ size: 150, uom: 'g' }] },
    { name: 'Cooking Apples', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'Rolled Oats', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'kg' }] },
    { name: 'Fresh Basil', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'punnet' }] },
];

async function seedIngredients() {
    console.log('Seeding ingredients...');
    const batch = writeBatch(db);
    allIngredients.forEach((ingredient) => {
        const docRef = doc(ingredientsCollection);
        batch.set(docRef, ingredient);
    });
    await batch.commit();
    console.log('Ingredients seeded.');
}


export async function getIngredients(): Promise<IngredientAdmin[]> {
  const q = query(ingredientsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  
  if (snapshot.empty) {
      await seedIngredients();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientAdmin));
  }

  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as IngredientAdmin));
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
