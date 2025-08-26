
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
    const constraints: QueryConstraint[] = [];
    
    // Default sort order
    constraints.push(orderBy('name'));

    if (filters?.categoryId && filters.categoryId !== 'all') {
        constraints.push(where('category.id', '==', filters.categoryId));
    }
    if (filters?.courseId && filters.courseId !== 'all') {
        constraints.push(where('courseIds', 'array-contains', filters.courseId));
    }
    
    // If a limit is provided, it's likely for a "latest" query, so we sort by recipe number instead.
    if (filters?.limit) {
        // Remove the name sort and add a recipeNumber sort
        constraints.shift(); 
        constraints.unshift(orderBy('recipeNumber', 'desc'));
        constraints.push(limit(filters.limit));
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
        console.warn(`Recipe with id ${id} not found.`);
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
      const updatedIngredients = recipeData.ingredients.map((ing) => {
        if ('id' in ing && ing.type === 'ingredient' && ing.id === fromIngredientId) {
          return { ...ing, id: toIngredientId };
        }
        return ing;
      });
      batch.update(recipeRef, { ingredients: updatedIngredients });
    }
  }

  await batch.commit();
}
