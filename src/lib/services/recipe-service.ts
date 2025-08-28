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
  startAfter,
  getCountFromServer,
} from 'firebase/firestore';
import { db } from '../firebase/firebase';
import type { Recipe } from '../types';

const recipesCollection = collection(db, 'recipes');
const PAGE_SIZE = 20;

export async function getRecipes(filters?: { 
    categoryId?: string; 
    courseTypeId?: string; 
    limit?: number, 
    startAfterDocId?: string;
    disablePagination?: boolean;
}): Promise<{ recipes: Recipe[], hasMore: boolean, lastDocId: string | null }> {
    const constraints: QueryConstraint[] = [];
    
    constraints.push(orderBy('recipeNumber'));

    if (filters?.categoryId && filters.categoryId !== 'all') {
        constraints.push(where('category.id', '==', filters.categoryId));
    }
    if (filters?.courseTypeId && filters.courseTypeId !== 'all') {
        constraints.push(where('courseTypeIds', 'array-contains', filters.courseTypeId));
    }
    
    if (filters?.startAfterDocId) {
        const lastDoc = await getDoc(doc(db, 'recipes', filters.startAfterDocId));
        if (lastDoc.exists()) {
            constraints.push(startAfter(lastDoc));
        }
    }

    const effectiveLimit = filters?.disablePagination ? 1000 : (filters?.limit || PAGE_SIZE);
    constraints.push(limit(effectiveLimit + 1));
    

    const q = query(recipesCollection, ...constraints);
    const snapshot = await getDocs(q);
    const recipes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));

    const hasMore = recipes.length > effectiveLimit;
    if (hasMore) {
        recipes.pop(); // Remove the extra item
    }

    const lastDocId = recipes.length > 0 ? recipes[recipes.length - 1].id : null;
    
    return {
        recipes,
        hasMore,
        lastDocId
    };
}

export async function getRecipesCount(): Promise<number> {
    const snapshot = await getCountFromServer(recipesCollection);
    return snapshot.data().count;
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
      courseTypeIds: recipe.courseTypeIds || [],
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
