
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Recipe } from '../types';

const recipesCollection = collection(db, 'recipes');

export async function getRecipes(): Promise<Recipe[]> {
  const q = query(recipesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));
}

export async function getRecipe(id: string): Promise<Recipe | null> {
    const docRef = doc(db, 'recipes', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Recipe;
    } else {
        return null;
    }
}

export async function addRecipe(recipe: Omit<Recipe, 'id'>): Promise<Recipe> {
  const docRef = await addDoc(recipesCollection, recipe);
  return { id: docRef.id, ...recipe };
}

export async function updateRecipe(id: string, recipe: Partial<Omit<Recipe, 'id'>>): Promise<void> {
  const recipeDoc = doc(db, 'recipes', id);
  await updateDoc(recipeDoc, recipe);
}

export async function deleteRecipe(id: string): Promise<void> {
  const recipeDoc = doc(db, 'recipes', id);
  await deleteDoc(recipeDoc);
}

    