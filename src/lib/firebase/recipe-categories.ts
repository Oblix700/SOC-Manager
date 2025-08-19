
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
import type { RecipeCategory } from '../types';

const recipeCategoriesCollection = collection(db, 'recipe-categories');

// MOCK DATA FOR SEEDING
const allRecipeCategories: Omit<RecipeCategory, 'id'>[] = [
    { name: 'Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)' },
    { name: 'Biscuit Dough' },
    { name: 'Breads' },
    { name: 'Cakes' },
    { name: 'Cakes and Biscuits' },
    { name: 'Cold Desserts' },
    { name: 'Cold Dishes' },
    { name: 'Cold Presentation' },
    { name: 'Dessert' },
    { name: 'Dough' },
    { name: 'Dressings' },
    { name: 'Egg Dishes' },
    { name: 'Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes' },
    { name: 'Fish Dishes' },
    { name: 'Fruit and Vegetable Dishes' },
    { name: 'Fruit and Vegetables' },
    { name: 'Hot and Cold Desserts' },
    { name: 'Hot and Cold Presentation' },
    { name: 'Hot Desserts' },
    { name: 'Meat, Poultry, Game and Offal Dishes' },
    { name: 'Meat Dishes' },
    { name: 'Milk and Dairy' },
    { name: 'Non-thermal Methods' },
    { name: 'Pasta and Other Fabricated Farinaceous Starch Dishes' },
    { name: 'Pastry Dishes' },
    { name: 'Pastry Products' },
    { name: 'Potato Dishes' },
    { name: 'Pulse, Grain (including Rice) and Vegetable Protein Dishes' },
    { name: 'Starch' },
    { name: 'Stocks, Sauces and Soups' },
].sort((a, b) => a.name.localeCompare(b.name));

async function seedRecipeCategories() {
    console.log('Seeding recipe categories...');
    const batch = writeBatch(db);
    allRecipeCategories.forEach((category) => {
        const docRef = doc(recipeCategoriesCollection);
        batch.set(docRef, category);
    });
    await batch.commit();
    console.log('Recipe categories seeded.');
}

export async function getRecipeCategories(): Promise<RecipeCategory[]> {
  const q = query(recipeCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);

  if (snapshot.empty) {
      await seedRecipeCategories();
      const newSnapshot = await getDocs(q);
      return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecipeCategory));
  }
  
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
