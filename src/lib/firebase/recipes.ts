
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
import type { Recipe, RecipeCategory, Course } from '../types';

const recipesCollection = collection(db, 'recipes');

// MOCK DATA for Seeding
const allRecipesData: Omit<Recipe, 'id' | 'category' | 'courseIds'> & { category: { name: string }, temp_id?: string, courseIds: string[] }[] = [
    // Kitchen Hand Course
    {
        temp_id: 'sago-pudding',
        name: 'Sago Pudding with Butterscotch Sauce',
        category: { name: 'Cold Desserts' },
        description: 'A classic sago pudding with a delicious butterscotch sauce.',
        ingredients: [
            { type: 'ingredient', id: 'ing-sago', quantity: 1, uom: 'cup' },
            { type: 'ingredient', id: 'ing-milk', quantity: 500, uom: 'ml' },
        ],
        courseIds: ['kitchen-hand-course-id'],
        method: ["Soak sago in water for 30 minutes.", "Boil milk and add soaked sago.", "Cook until translucent, stirring continuously.", "Serve warm with butterscotch sauce."],
        notes: ["Can be served chilled as well."]
    },

    // Cook Course
    {
        temp_id: 'banana-fritters',
        name: 'Banana Fritters',
        category: { name: 'Hot Desserts' },
        description: 'Crispy fried banana fritters served with a warm apricot sauce.',
        ingredients: [
            { type: 'ingredient', id: 'ing-banana', quantity: 4, uom: 'pcs' },
            { type: 'recipe', id: 'frying-batter', quantity: 150, uom: 'g' },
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
        temp_id: 'cherry-flan',
        name: 'Cherry Flan (Using Fresh Cherries)',
        category: { name: 'Bakery Products (Flans, Tarts, Tartlets, Pies, Crumbles, Cobblers)' },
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
        temp_id: 'ratatouille',
        name: 'Ratatouille',
        category: { name: 'Fruit and Vegetable Dishes' },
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
        temp_id: 'frying-batter',
        name: "Frying Batter",
        description: "A simple, all-purpose batter for deep frying.",
        category: { name: "Dough" },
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
    },
    // Chef Course Recipes
    {
        temp_id: 'beef-bourguignon',
        name: 'Beef Bourguignon',
        category: { name: 'Meat, Poultry, Game and Offal Dishes' },
        description: 'A rich and savory beef stew braised in red wine.',
        ingredients: [
            { type: 'ingredient', id: 'ing-beef-chuck', quantity: 1, uom: 'kg' },
            { type: 'ingredient', id: 'ing-pancetta', quantity: 150, uom: 'g' },
            { type: 'ingredient', id: 'ing-carrot', quantity: 2, uom: 'pcs' },
            { type: 'ingredient', id: 'ing-onion', quantity: 1, uom: 'pcs' },
            { type: 'ingredient', id: 'ing-garlic', quantity: 2, uom: 'clove' },
            { type: 'ingredient', id: 'ing-red-wine', quantity: 750, uom: 'ml' },
            { type: 'ingredient', id: 'ing-beef-stock', quantity: 500, uom: 'ml' },
            { type: 'ingredient', id: 'ing-flour', quantity: 2, uom: 'tbsp' },
        ],
        courseIds: ['chef-course-id'],
        method: [
            "Pat beef dry and season.",
            "In a large Dutch oven, cook pancetta until crisp. Remove pancetta, leave fat.",
            "Sear beef in batches until browned on all sides. Remove and set aside.",
            "Sauté carrots and onions until softened. Add garlic and cook for 1 minute.",
            "Sprinkle with flour and cook for 1 minute.",
            "Pour in red wine, scraping up any browned bits. Bring to a simmer.",
            "Return beef and pancetta to the pot. Add beef stock.",
            "Cover and braise in a 160°C oven for 2.5-3 hours until tender."
        ],
        notes: ["Traditionally garnished with pearl onions and mushrooms.", "Serves 6-8."]
    },
    {
        temp_id: 'chocolate-lava-cake',
        name: 'Chocolate Lava Cake',
        category: { name: 'Hot Desserts' },
        description: 'Individual chocolate cakes with a molten, liquid center.',
        ingredients: [
            { type: 'ingredient', id: 'ing-dark-chocolate', quantity: 120, uom: 'g' },
            { type: 'ingredient', id: 'ing-unsalted-butter', quantity: 120, uom: 'g' },
            { type: 'ingredient', id: 'ing-egg', quantity: 2, uom: 'pcs' },
            { type: 'ingredient', id: 'ing-egg-yolk', quantity: 2, uom: 'pcs' },
            { type: 'ingredient', id: 'ing-caster-sugar', quantity: 60, uom: 'g' },
            { type: 'ingredient', id: 'ing-flour', quantity: 2, uom: 'tbsp' },
        ],
        courseIds: ['chef-course-id'],
        method: [
            "Preheat oven to 200°C. Butter and flour 4 ramekins.",
            "Melt chocolate and butter together over a bain-marie or in the microwave.",
            "In a separate bowl, whisk together eggs, egg yolks, and sugar until pale and thick.",
            "Gently fold the melted chocolate mixture into the egg mixture.",
            "Fold in the flour until just combined.",
            "Divide batter among the prepared ramekins.",
            "Bake for 12-14 minutes, until the sides are firm but the center is still soft.",
            "Let cool for 1 minute, then invert onto plates and serve immediately."
        ],
        notes: ["Serve with vanilla ice cream or a dusting of powdered sugar.", "Serves 4."]
    }
];

async function seedRecipes() {
    console.log('Seeding recipes...');
    const batch = writeBatch(db);
    
    // Fetch dependent collections to map names/temp_ids to actual Firestore IDs
    const recipeCategoriesSnapshot = await getDocs(query(collection(db, 'recipe-categories'), orderBy('name')));
    const recipeCategoryList = recipeCategoriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as RecipeCategory));

    const coursesSnapshot = await getDocs(query(collection(db, 'courses')));
    const courseList = coursesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
    
    const courseNameToIdMap = new Map<string, string>();
    courseList.forEach(course => {
        if(course.name === 'Kitchen Hand Course') courseNameToIdMap.set('kitchen-hand-course-id', course.id);
        if(course.name === 'Cook Course') courseNameToIdMap.set('cook-course-id', course.id);
        if(course.name === 'Chef Course') courseNameToIdMap.set('chef-course-id', course.id);
    });

    const tempIdToFirestoreIdMap = new Map<string, string>();

    // First pass: create docs and map temp IDs to new Firestore IDs
    allRecipesData.forEach(recipeData => {
        if (recipeData.temp_id) {
            const newDocRef = doc(recipesCollection);
            tempIdToFirestoreIdMap.set(recipeData.temp_id, newDocRef.id);
        }
    });

    // Second pass: set data with correct foreign keys
    allRecipesData.forEach(recipeData => {
        const { temp_id, ...dataToSave } = recipeData;
        
        const category = recipeCategoryList.find(c => c.name === recipeData.category.name);
        if (!category) {
            console.warn(`Category "${recipeData.category.name}" not found for recipe "${recipeData.name}". Skipping.`);
            return;
        }

        const finalRecipeData = {
            ...dataToSave,
            category: category,
            courseIds: recipeData.courseIds.map(courseTempId => courseNameToIdMap.get(courseTempId) || '').filter(id => id),
            ingredients: dataToSave.ingredients.map(ing => {
                if (ing.type === 'recipe' && tempIdToFirestoreIdMap.has(ing.id)) {
                    return { ...ing, id: tempIdToFirestoreIdMap.get(ing.id)! };
                }
                // In a real app, you'd map ingredient IDs too
                return ing;
            })
        };
        
        const docId = temp_id ? tempIdToFirestoreIdMap.get(temp_id)! : doc(recipesCollection).id;
        const docRef = doc(db, 'recipes', docId);
        batch.set(docRef, finalRecipeData);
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
