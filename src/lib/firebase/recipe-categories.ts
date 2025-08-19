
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
    { id: 'cat-1', name: 'Cold Dishes' },
    { id: 'cat-2', name: 'Fruit and Vegetable Dishes' },
    { id: 'cat-3', name: 'Potato Dishes' },
    { id: 'cat-4', name: 'Pulse and Grain' },
    { id: 'cat-5', name: 'Pasta' },
    { id: 'cat-6', name: 'Meat and Poultry' },
    { id: 'cat-7', name: 'Fish and Shellfish' },
    { id: 'cat-8', name: 'Stock, Sauce, and Soup' },
    { id: 'cat-9', name: 'Egg Dish' },
    { id: 'cat-10', name: 'Pastry' },
    { id: 'cat-11', name: 'Biscuit' },
    { id: 'cat-12', name: 'Cake' },
    { id: 'cat-13', name: 'Bread' },
    { id: 'cat-14', name: 'Bakery Product' },
    { id: 'cat-15', name: 'Hot Dessert' },
    { id: 'cat-16', name: 'Cold Dessert' },
    { id: 'cat-17', name: 'Main Course' },
    { id: 'cat-18', name: 'Dessert' },
    { id: 'cat-19', name: 'Appetizer' },
    { id: 'cat-20', name: 'Salad' },
    { id: 'cat-21', name: 'Soup' },
    { id: 'cat-22', name: 'Breakfast' },
    { id: 'cat-23', name: 'Side Dish' },
    { id: 'cat-24', name: 'Bakery' },
    { id: 'cat-25', name: 'Sauce' },
    { id: 'cat-26', name: 'Starch' },
    { id: 'cat-27', name: 'Meat Dishes' },
    { id: 'cat-28', name: 'Fish Dishes' },
    { id: 'cat-29', name: 'Dressings' },
    { id: 'cat-30', name: 'Dough' },
    { id: 'cat-31', name: 'Cakes and Biscuits' },
    { id: 'cat-32', name: 'Hot and Cold Presentation' },
    { id: 'cat-33', name: 'Milk and Dairy' },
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
