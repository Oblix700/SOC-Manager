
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
  where,
  writeBatch,
  getDocFromServer,
  QueryConstraint,
  limit,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Recipe, RecipeIngredient } from '../types';

const recipesCollection = collection(db, 'recipes');

export async function getRecipes(filters?: { categoryId?: string; courseId?: string; limit?: number }): Promise<Recipe[]> {
    const constraints: QueryConstraint[] = [orderBy('recipeNumber', 'desc')]; // Order by recipeNumber to get recent ones
    
    if (filters?.categoryId && filters.categoryId !== 'all') {
        constraints.push(where('category.id', '==', filters.categoryId));
    }
    if (filters?.courseId && filters.courseId !== 'all') {
        constraints.push(where('courseIds', 'array-contains', filters.courseId));
    }
    if (filters?.limit) {
        constraints.push(limit(filters.limit));
    }

    // If no specific filters are applied that would change the default sort order, sort by name for the main list
    if (!filters?.limit) {
        constraints.shift(); // remove the recipeNumber sort
        constraints.unshift(orderBy('name')); // add name sort
    }


    const q = query(recipesCollection, ...constraints);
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
  const recipeData = {
      ...recipe,
      courseIds: recipe.courseIds || [],
  };
  const docRef = await addDoc(recipesCollection, recipeData);
  return { id: docRef.id, ...recipeData };
}

export async function updateRecipe(id: string, recipe: Partial<Omit<Recipe, 'id'>>): Promise<void> {
  const docRef = doc(db, 'recipes', id);
  await updateDoc(docRef, recipe);
}

export async function deleteRecipe(id: string): Promise<void> {
  const docRef = doc(db, 'recipes', id);
  await deleteDoc(docRef);
}

export async function batchUpdateIngredientInRecipes(recipeIds: string[], fromIngredientId: string, toIngredientId: string): Promise<void> {
  const batch = writeBatch(db);

  for (const recipeId of recipeIds) {
    const recipeRef = doc(db, 'recipes', recipeId);
    
    // We need to fetch the document first to get the current ingredients array
    const recipeDoc = await getDocFromServer(recipeRef);

    if (recipeDoc.exists()) {
      const recipeData = recipeDoc.data() as Recipe;
      const updatedIngredients = recipeData.ingredients.map((ing: RecipeIngredient) => {
        if (ing.type === 'ingredient' && ing.id === fromIngredientId) {
          return { ...ing, id: toIngredientId };
        }
        return ing;
      });
      batch.update(recipeRef, { ingredients: updatedIngredients });
    }
  }

  await batch.commit();
}
