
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
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Recipe, RecipeCategory } from '../types';

const recipesCollection = collection(db, 'recipes');

// MOCK DATA for Seeding
const allRecipesData: Omit<Recipe, 'id'>[] = [
    {
        name: 'Banana Fritters',
        category: { id: 'dessert-cat', name: 'Hot Desserts' },
        description: 'Crispy fried banana fritters served with a warm apricot sauce.',
        ingredients: [
            { type: 'ingredient', id: 'ing-banana', quantity: 4, uom: 'pcs' },
            { type: 'recipe', id: 'recipe-frying-batter', quantity: 150, uom: 'g' },
            { type: 'ingredient', id: 'ing-apricot-sauce', quantity: 125, uom: 'ml' },
        ],
        courseIds: ['cook-course-id'],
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
        name: 'Cherry Flan (Using Fresh Cherries)',
        category: { id: 'bakery-cat', name: 'Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)' },
        description: 'A delightful flan with fresh cherries and a sweet glaze.',
        ingredients: [
            { type: 'ingredient', id: 'ing-sugar-paste', quantity: 100, uom: 'g' },
            { type: 'ingredient', id: 'ing-cherries', quantity: 250, uom: 'g' },
            { type: 'ingredient', id: 'ing-sugar', quantity: 50, uom: 'g' },
            { type: 'ingredient', id: 'ing-red-glaze', quantity: 2, uom: 'tbsp' },
        ],
        courseIds: ['cook-course-id'],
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
        name: 'Ratatouille',
        category: { id: 'veg-cat', name: 'Fruit and Vegetable Dishes' },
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
        courseIds: ['cook-course-id'],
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
    {
        name: 'Sago Pudding with Butterscotch Sauce',
        category: { id: 'dessert-cat', name: 'Cold Desserts' },
        description: 'A classic sago pudding with a delicious butterscotch sauce.',
        ingredients: [
            { type: 'ingredient', id: 'ing-sago', quantity: 1, uom: 'cup' },
            { type: 'ingredient', id: 'ing-milk', quantity: 500, uom: 'ml' },
        ],
        courseIds: ['kitchen-hand-course-id'],
        method: ["Soak sago in water for 30 minutes.", "Boil milk and add soaked sago.", "Cook until translucent, stirring continuously.", "Serve warm with butterscotch sauce."],
        notes: ["Can be served chilled as well."]
    },
    {
        name: "Frying Batter",
        id: "recipe-frying-batter",
        description: "A simple, all-purpose batter for deep frying.",
        category: { id: "dough-cat", name: "Dough" },
        ingredients: [
          { type: 'ingredient', id: 'ing-flour', quantity: 100, uom: 'g' },
          { type: 'ingredient', id: 'ing-salt', quantity: 1, uom: 'pinch' },
          { type: 'ingredient', id: 'ing-oil', quantity: 1, uom: 'tbsp' },
          { type: 'ingredient', id: 'ing-water', quantity: 150, uom: 'ml' },
          { type: 'ingredient', id: 'ing-egg-white', quantity: 1, uom: 'each' },
        ],
        courseIds: ["cook-course-id"],
        method: [
            "Sieve the flour and salt.",
            "Make a well, add oil and sufficient water to make a thick coating batter.",
            "Beat well and allow to stand for 30 minutes.",
            "Whisk the egg white until stiff but not dry.",
            "Fold into the batter just before use."
        ],
        notes: ["The consistency of the batter should be thick enough to coat the back of a spoon."]
    }
];

async function seedRecipes() {
    console.log('Seeding recipes...');
    const batch = writeBatch(db);
    allRecipesData.forEach(recipe => {
        // Use a predefined ID if it exists, otherwise let Firestore generate one
        const docRef = recipe.id ? doc(recipesCollection, recipe.id) : doc(recipesCollection);
        batch.set(docRef, recipe);
    });
    await batch.commit();
    console.log('Recipes seeded.');
}

export async function getRecipes(): Promise<Recipe[]> {
    const q = query(recipesCollection, orderBy('name'));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        await seedRecipes();
        const newSnapshot = await getDocs(q);
        return newSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));
    }
    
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
  const docRef = doc(db, 'recipes', id);
  await updateDoc(docRef, recipe);
}

export async function deleteRecipe(id: string): Promise<void> {
  const docRef = doc(db, 'recipes', id);
  await deleteDoc(docRef);
}
