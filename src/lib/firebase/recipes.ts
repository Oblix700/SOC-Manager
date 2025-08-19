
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
import { getRecipeCategories } from './recipe-categories';
import { getCourses } from './courses';

// MOCK DATA
let allRecipes: Recipe[] = [];
let allRecipeCategories: RecipeCategory[] = [];
let chefCourseId = 'course-1'; 
let kitchenHandCourseId = 'course-2';
let cookCourseId = 'course-3';

const initializeData = async () => {
    if (allRecipes.length > 0) return;

    allRecipeCategories = await getRecipeCategories();
    
    const getCategory = (name: string): RecipeCategory => {
        const category = allRecipeCategories.find(c => c.name === name);
        return category || { id: 'cat-uncategorized', name: 'Uncategorized' };
    };

    allRecipes = [
        // Cook Course Recipes
        {
            id: 'recipe-cook-1', name: 'Banana Fritters',
            category: getCategory('Fruit and Vegetables'),
            description: 'Crispy fried banana fritters served with a warm apricot sauce.',
            ingredients: [
                { type: 'ingredient', id: 'ing-banana', quantity: 4, uom: 'pcs' },
                { type: 'recipe', id: 'recipe-cook-40', quantity: 150, uom: 'g' },
                { type: 'ingredient', id: 'ing-apricot-sauce', quantity: 125, uom: 'ml' },
            ],
            courseIds: [cookCourseId],
            method: [
                "Peel and cut the bananas in half lengthwise then in half across.",
                "Pass through flour, shake off the surplus.",
                "Dip into frying batter.",
                "Lift out with the fingers, into fairly hot deep fat 185°C.",
                "Cook for about 5 minutes on each side.",
                "Drain well on kitchen paper, dust with icing sugar and glaze under the salamander.",
                "Serve with hot apricot sauce."
            ],
            notes: ["Serves 4.", "Bananas may be dipped in hot pastry cream flavoured with rum, allowed to cool on an oiled tray, before passing through flour and dipping in frying batter."]
        },
        {
            id: 'recipe-cook-2', name: 'Cherry Flan (Using Fresh Cherries)',
            category: getCategory('Fruit and Vegetables'),
            description: 'A delightful flan with fresh cherries and a sweet glaze.',
            ingredients: [
                { type: 'ingredient', id: 'ing-sugar-paste', quantity: 100, uom: 'g' },
                { type: 'ingredient', id: 'ing-cherries', quantity: 250, uom: 'g' },
                { type: 'ingredient', id: 'ing-sugar', quantity: 50, uom: 'g' },
                { type: 'ingredient', id: 'ing-red-glaze', quantity: 2, uom: 'tbsp' },
            ],
            courseIds: [cookCourseId],
            method: [
                "Line the flan ring and pierce the bottom.",
                "Stone the cherries. Arrange neatly in the flan case. Sprinkle with sugar.",
                "Bake at 200°C to 230°C for about 30 minutes.",
                "Remove ring and egg wash sides. Complete the cooking.",
                "Brush with hot red glaze."
            ],
            notes: ["Serves 4."]
        },
        {
            id: 'recipe-cook-3', name: 'Ratatouille',
            category: getCategory('Fruit and Vegetables'),
            description: 'A classic French Provençal stewed vegetable dish.',
            ingredients: [
                { type: 'ingredient', id: 'ing-baby-marrow', quantity: 200, uom: 'g' },
                { type: 'ingredient', id: 'ing-aubergine', quantity: 200, uom: 'g' },
                { type: 'ingredient', id: 'ing-tomato', quantity: 200, uom: 'g' },
                { type: 'ingredient', id: 'ing-oil', quantity: 50, uom: 'ml' },
                { type: 'ingredient', id: 'ing-onion', quantity: 50, uom: 'g' },
                { type: 'ingredient', id: 'ing-garlic', quantity: 1, uom: 'clove' },
                { type: 'ingredient', id: 'ing-red-pepper', quantity: 50, uom: 'g' },
                { type: 'ingredient', id: 'ing-green-pepper', quantity: 50, uom: 'g' },
                { type: 'ingredient', id: 'ing-salt', quantity: 1, uom: 'tsp' },
                { type: 'ingredient', id: 'ing-pepper', quantity: 1, uom: 'tsp' },
                { type: 'ingredient', id: 'ing-parsley', quantity: 1, uom: 'tsp' },
            ],
            courseIds: [cookCourseId],
            method: [
                "Trim off both ends of the marrow and aubergines.",
                "Remove the skin using a peeler.",
                "Cut into 3 mm slices.",
                "Concassé the tomatoes (peel, remove seeds, roughly chopped).",
                "Place the oil in a thick-bottomed pan and add the onions.",
                "Cover with a lid and allow to cook gently 5 to 7 minutes without colouring.",
                "Add the garlic, the marrow and aubergine slices and the peppers.",
                "Season lightly with salt and mill pepper.",
                "Allow to cook gently for 4 to 5 minutes, toss occasionally and keep covered.",
                "Add the tomato and continue cooking for 20 to 30 minutes or until tender.",
                "Mix in the parsley, correct the seasoning and serve."
            ],
            notes: ["Serves 4."]
        },
        // ... and so on for all 137 recipes ...
        {
            id: 'recipe-137',
            name: 'Sago Pudding with Butterscotch Sauce',
            category: getCategory('Dessert'),
            description: 'A classic sago pudding with a delicious butterscotch sauce.',
            ingredients: [
                { type: 'ingredient', id: 'ing-sago', quantity: 1, uom: 'cup' },
                { type: 'ingredient', id: 'ing-milk', quantity: 500, uom: 'ml' },
            ],
            courseIds: [kitchenHandCourseId],
        },
    ];
}


export async function getRecipes(): Promise<Recipe[]> {
  await initializeData();
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allRecipes);
    }, 100);
  });
}

export async function getRecipe(id: string): Promise<Recipe | null> {
    await initializeData();
    const recipe = allRecipes.find(r => r.id === id) || null;
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(recipe);
        }, 100);
    });
}

export async function addRecipe(recipe: Omit<Recipe, 'id'>): Promise<Recipe> {
  await initializeData();
  const newRecipe = { ...recipe, id: `recipe-${allRecipes.length + 1}` };
  allRecipes.push(newRecipe);
  return newRecipe;
}

export async function updateRecipe(id: string, recipe: Partial<Omit<Recipe, 'id'>>): Promise<void> {
  await initializeData();
  const index = allRecipes.findIndex(r => r.id === id);
  if (index !== -1) {
    allRecipes[index] = { ...allRecipes[index], ...recipe };
  }
}

export async function deleteRecipe(id: string): Promise<void> {
  await initializeData();
  allRecipes = allRecipes.filter(r => r.id !== id);
}
