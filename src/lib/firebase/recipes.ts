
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
import type { Recipe, RecipeCategory } from '../types';

const recipesCollection = collection(db, 'recipes');

// MOCK DATA
const allRecipeCategories: RecipeCategory[] = [
  { id: 'cat-1', name: 'Main Course' },
  { id: 'cat-2', name: 'Dessert' },
  { id: 'cat-3', name: 'Appetizer' },
  { id: 'cat-4', name: 'Salad' },
  { id: 'cat-5', name: 'Soup' },
  { id: 'cat-6', name: 'Breakfast' },
  { id: 'cat-7', name: 'Side Dish' },
  { id: 'cat-8', name: 'Bakery' },
  { id: 'cat-9', name: 'Sauce' },
];

const allRecipes: Recipe[] = [
    {
        id: 'recipe-1',
        name: 'Classic Beef Stew',
        category: allRecipeCategories[0],
        courseIds: ['course-1'],
        description: 'A hearty and warming beef stew with root vegetables, perfect for a cold day. Slow-cooked to bring out the rich flavors.',
        ingredients: [
          { id: 'ing-beef', type: 'ingredient', quantity: 1, uom: 'kg' },
          { id: 'ing-carrot', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-potato', type: 'ingredient', quantity: 3, uom: 'pcs' },
          { id: 'ing-onion', type: 'ingredient', quantity: 1, uom: 'pcs' },
          { id: 'ing-beef-stock', type: 'ingredient', quantity: 500, uom: 'ml' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-flour', type: 'ingredient', quantity: 30, uom: 'g' },
        ],
    },
    {
        id: 'recipe-2',
        name: 'Chocolate Lava Cake',
        category: allRecipeCategories[1],
        courseIds: ['course-3'],
        description: 'Indulgent and decadent chocolate cakes with a molten, gooey center. A dessert that is sure to impress.',
        ingredients: [
          { id: 'ing-chocolate', type: 'ingredient', quantity: 200, uom: 'g' },
          { id: 'ing-butter', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-egg', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-sugar', type: 'ingredient', quantity: 50, uom: 'g' },
          { id: 'ing-flour', type: 'ingredient', quantity: 30, uom: 'g' },
        ],
    },
    {
        id: 'recipe-3',
        name: 'Garlic Bread',
        category: allRecipeCategories[6],
        courseIds: ['course-1', 'course-2'],
        description: 'Crispy, buttery, and loaded with garlic. The perfect side for any pasta dish or soup.',
        ingredients: [
          { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-butter', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 3, uom: 'pcs' },
          { id: 'ing-parsley', type: 'ingredient', quantity: 10, uom: 'g' },
        ],
    },
    {
        id: 'recipe-4',
        name: 'Chicken Caesar Salad',
        category: allRecipeCategories[3],
        courseIds: ['course-1'],
        description: 'A classic salad with grilled chicken, romaine lettuce, croutons, and creamy Caesar dressing.',
        ingredients: [
          { id: 'ing-chicken-breast', type: 'ingredient', quantity: 200, uom: 'g' },
          { id: 'ing-lettuce', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-croutons', type: 'ingredient', quantity: 50, uom: 'g' },
          { id: 'ing-parmesan', type: 'ingredient', quantity: 30, uom: 'g' },
          { id: 'ing-lemon', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-olive-oil', type: 'ingredient', quantity: 2, uom: 'tbsp' },
        ],
    },
    {
        id: 'recipe-5',
        name: 'Creamy Tomato Soup',
        category: allRecipeCategories[4],
        courseIds: ['course-1'],
        description: 'A creamy and rich tomato soup, perfect for a light lunch or as a starter.',
        ingredients: [
          { id: 'ing-tomato', type: 'ingredient', quantity: 800, uom: 'g' },
          { id: 'ing-onion', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-veg-stock', type: 'ingredient', quantity: 500, uom: 'ml' },
          { id: 'ing-cream', type: 'ingredient', quantity: 100, uom: 'ml' },
        ],
    },
    {
        id: 'recipe-6',
        name: 'Scrambled Eggs on Toast',
        category: allRecipeCategories[5],
        courseIds: [],
        description: 'A simple and delicious breakfast classic. Fluffy scrambled eggs served on toasted bread.',
        ingredients: [
          { id: 'ing-egg', type: 'ingredient', quantity: 3, uom: 'pcs' },
          { id: 'ing-bread', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-butter', type: 'ingredient', quantity: 20, uom: 'g' },
          { id: 'ing-milk', type: 'ingredient', quantity: 30, uom: 'ml' },
        ],
    },
    {
        id: 'recipe-7',
        name: 'Roasted Asparagus',
        category: allRecipeCategories[6],
        courseIds: ['course-1'],
        description: 'Tender-crisp asparagus spears roasted with olive oil, salt, and pepper.',
        ingredients: [
          { id: 'ing-asparagus', type: 'ingredient', quantity: 500, uom: 'g' },
          { id: 'ing-olive-oil', type: 'ingredient', quantity: 1, uom: 'tbsp' },
          { id: 'ing-salt', type: 'ingredient', quantity: 1, uom: 'tsp' },
          { id: 'ing-pepper', type: 'ingredient', quantity: 0.5, uom: 'tsp' },
        ],
    },
    {
        id: 'recipe-8',
        name: 'Spaghetti Carbonara',
        category: allRecipeCategories[0],
        courseIds: ['course-1'],
        description: 'A classic Italian pasta dish with eggs, cheese, pancetta, and pepper.',
        ingredients: [
          { id: 'ing-spaghetti', type: 'ingredient', quantity: 400, uom: 'g' },
          { id: 'ing-egg', type: 'ingredient', quantity: 4, uom: 'pcs' },
          { id: 'ing-parmesan', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-pancetta', type: 'ingredient', quantity: 150, uom: 'g' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 2, uom: 'pcs' },
        ],
    },
    {
        id: 'recipe-9',
        name: 'Apple Crumble',
        category: allRecipeCategories[1],
        courseIds: ['course-3'],
        description: 'Warm and comforting baked apples with a crunchy oat topping.',
        ingredients: [
          { id: 'ing-apple', type: 'ingredient', quantity: 4, uom: 'pcs' },
          { id: 'ing-flour', type: 'ingredient', quantity: 150, uom: 'g' },
          { id: 'ing-butter', type: 'ingredient', quantity: 75, uom: 'g' },
          { id: 'ing-sugar', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-oats', type: 'ingredient', quantity: 50, uom: 'g' },
        ],
    },
    {
        id: 'recipe-10',
        name: 'Bruschetta with Tomato & Basil',
        category: allRecipeCategories[2],
        courseIds: ['course-2'],
        description: 'Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.',
        ingredients: [
          { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-tomato', type: 'ingredient', quantity: 4, uom: 'pcs' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 1, uom: 'pcs' },
          { id: 'ing-basil', type: 'ingredient', quantity: 1, uom: 'punnet' },
          { id: 'ing-olive-oil', type: 'ingredient', quantity: 3, uom: 'tbsp' },
        ],
    },
    {
        id: 'recipe-11',
        name: 'French Onion Soup',
        category: allRecipeCategories[4],
        courseIds: ['course-1'],
        description: 'A classic French soup made with caramelized onions and beef stock, topped with croutons and melted cheese.',
        ingredients: [
            { id: 'ing-onion', type: 'ingredient', quantity: 4, uom: 'pcs' },
            { id: 'ing-butter', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'ing-beef-stock', type: 'ingredient', quantity: 1, uom: 'l' },
            { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'ing-parmesan', name: 'Gruyère Cheese', type: 'ingredient', quantity: 100, uom: 'g' },
        ]
    },
    {
        id: 'recipe-12',
        name: 'Hollandaise Sauce',
        category: allRecipeCategories[8],
        courseIds: ['course-1'],
        description: 'A rich and creamy sauce made from egg yolk, melted butter, and lemon juice. A mother sauce of French cuisine.',
        ingredients: [
            { id: 'ing-egg', type: 'ingredient', quantity: 3, uom: 'pcs' },
            { id: 'ing-butter', type: 'ingredient', quantity: 200, uom: 'g' },
            { id: 'ing-lemon', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'ing-salt', type: 'ingredient', quantity: 1, uom: 'tsp' },
        ]
    }
];

export async function getRecipes(): Promise<Recipe[]> {
  // Simulating firestore fetch. In a real app, you'd remove the mock data and use the commented code.
   return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allRecipes);
    }, 500);
  });
  /*
  const q = query(recipesCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));
  */
}

export async function getRecipe(id: string): Promise<Recipe | null> {
    // Simulating firestore fetch.
    const recipe = allRecipes.find(r => r.id === id) || null;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(recipe);
        }, 300);
    });
    /*
    const docRef = doc(db, 'recipes', id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Recipe;
    } else {
        return null;
    }
    */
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
