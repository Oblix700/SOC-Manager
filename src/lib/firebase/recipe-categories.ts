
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
    { id: 'cat-1', name: 'Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)' },
    { id: 'cat-2', name: 'Biscuit Dough' },
    { id: 'cat-3', name: 'Breads' },
    { id: 'cat-4', name: 'Cakes' },
    { id: 'cat-5', name: 'Cakes and Biscuits' },
    { id: 'cat-6', name: 'Cold Desserts' },
    { id: 'cat-7', name: 'Cold Dishes' },
    { id: 'cat-8', name: 'Cold Presentation' },
    { id: 'cat-9', name: 'Dessert' },
    { id: 'cat-10', name: 'Dough' },
    { id: 'cat-11', name: 'Dressings' },
    { id: 'cat-12', name: 'Egg Dishes' },
    { id: 'cat-13', name: 'Fish (Round and Flat) and Shellfish (Crustaceans, Cephalopods, Molluscs) Dishes' },
    { id: 'cat-14', name: 'Fish Dishes' },
    { id: 'cat-15', name: 'Fruit and Vegetable Dishes' },
    { id: 'cat-16', name: 'Fruit and Vegetables' },
    { id: 'cat-17', name: 'Hot and Cold Desserts' },
    { id: 'cat-18', name: 'Hot and Cold Presentation' },
    { id: 'cat-19', name: 'Hot Desserts' },
    { id: 'cat-20', name: 'Meat, Poultry, Game and Offal Dishes' },
    { id: 'cat-21', name: 'Meat Dishes' },
    { id: 'cat-22', name: 'Milk and Dairy' },
    { id: 'cat-23', name: 'Non-thermal Methods' },
    { id: 'cat-24', name: 'Pasta and Other Fabricated Farinaceous Starch Dishes' },
    { id: 'cat-25', name: 'Pastry Dishes' },
    { id: 'cat-26', name: 'Pastry Products' },
    { id: 'cat-27', name: 'Potato Dishes' },
    { id: 'cat-28', name: 'Pulse, Grain (including Rice) and Vegetable Protein Dishes' },
    { id: 'cat-29', name: 'Starch' },
    { id: 'cat-30', name: 'Stocks, Sauces and Soups' },
];


export async function getRecipeCategories(): Promise<RecipeCategory[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allRecipeCategories.sort((a,b) => a.name.localeCompare(b.name)));
    }, 100);
  });
  /*
  const q = query(recipeCategoriesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecipeCategory));
  */
}

export async function addRecipeCategory(category: Omit<RecipeCategory, 'id'>): Promise<RecipeCategory> {
  const newCategory = { ...category, id: `cat-${allRecipeCategories.length + 1}` };
  allRecipeCategories.push(newCategory);
  return newCategory;
}

export async function updateRecipeCategory(id: string, category: Partial<RecipeCategory>): Promise<void> {
  const index = allRecipeCategories.findIndex(c => c.id === id);
  if (index !== -1) {
    allRecipeCategories[index] = { ...allRecipeCategories[index], ...category };
  }
}

export async function deleteRecipeCategory(id: string): Promise<void> {
  const index = allRecipeCategories.findIndex(c => c.id === id);
  if (index !== -1) {
    allRecipeCategories.splice(index, 1);
  }
}
