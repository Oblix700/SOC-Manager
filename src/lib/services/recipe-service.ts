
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
} from 'firebase/firestore';
import { db } from '../firebase/firebase';
import type { Recipe, RecipeIngredient } from '../types';

const recipesCollection = collection(db, 'recipes');
const PAGE_SIZE = 20;

export async function getRecipes(filters?: { 
    categoryId?: string; 
    courseId?: string; 
    limit?: number, 
    startAfterDocId?: string;
    disablePagination?: boolean;
}): Promise<{ recipes: Recipe[], hasMore: boolean, lastDocId: string | null }> {
    const constraints: QueryConstraint[] = [];
    
    // Default sort order
    constraints.push(orderBy('recipeNumber'));

    if (filters?.categoryId && filters.categoryId !== 'all') {
        constraints.push(where('category.id', '==', filters.categoryId));
    }
    if (filters?.courseId && filters.courseId !== 'all') {
        constraints.push(where('courseIds', 'array-contains', filters.courseId));
    }
    
    // For pagination
    if (filters?.startAfterDocId) {
        const lastDoc = await getDoc(doc(db, 'recipes', filters.startAfterDocId));
        if (lastDoc.exists()) {
            constraints.push(startAfter(lastDoc));
        }
    }

    if (filters?.limit) {
        constraints.push(limit(filters.limit));
    } else if (!filters?.disablePagination) {
        constraints.push(limit(PAGE_SIZE));
    }

    const q = query(recipesCollection, ...constraints);
    const snapshot = await getDocs(q);
    const recipes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));

    const lastVisible = snapshot.docs[snapshot.docs.length - 1];
    const lastDocId = lastVisible ? lastVisible.id : null;

    // To check if there's more, we fetch one more than the page size
    const nextQueryConstraints = [...constraints];
    if (!filters?.disablePagination) {
        // Find and replace the limit constraint
        const limitIndex = nextQueryConstraints.findIndex(c => (c as any)._type === 'limit');
        if (limitIndex > -1) {
            nextQueryConstraints[limitIndex] = limit(PAGE_SIZE + 1);
        } else {
            nextQueryConstraints.push(limit(PAGE_SIZE + 1));
        }
    }

    const nextQuery = query(recipesCollection, ...nextQueryConstraints);
    const nextSnapshot = await getDocs(nextQuery);

    return {
        recipes,
        hasMore: !filters?.disablePagination && nextSnapshot.docs.length > PAGE_SIZE,
        lastDocId
    };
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
