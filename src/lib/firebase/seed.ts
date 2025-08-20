
import { collection, addDoc, getDocs, query, where, getCountFromServer } from 'firebase/firestore';
import { db } from './firebase';

const courseTypesToAdd = [
    { name: 'Kitchen Hand Course', description: 'Basic culinary skills for kitchen assistants.' },
    { name: 'Chef Course', description: 'Advanced culinary training for aspiring chefs.' },
    { name: 'Cook Course', description: 'Intermediate culinary training for cooks.' },
];

const recipeCategoriesToAdd = [
    // From previous list
    { name: "Pastry, Tarts & Pies" },
    { name: "Pastries" },
    { name: "Cakes & Biscuits" },
    { name: "Vegetable Garnishes" },
    { name: "Preservation" },
    // From image
    { name: "Bakery" },
    { name: "Breads" },
    { name: "Biscuits" },
    { name: "Cakes" },
    { name: "Cold Desserts" },
    { name: "Cold Dishes" },
    { name: "Cold Presentation" },
    { name: "Desserts" },
    { name: "Dough" },
    { name: "Dressings" },
    { name: "Egg Dishes" },
    { name: "Farinaceous" },
    { name: "Fish" },
    { name: "Fish Dishes" },
    { name: "Fruit" },
    { name: "Hot and Cold Desserts" },
    { name: "Hot Desserts" },
    { name: "Meat Dishes" },
    { name: "Meat, Poultry" },
    { name: "Milk and Egg Dishes" },
    { name: "Non-thom" },
    { name: "Pasta and Rice" },
    { name: "Pastry Dishes" },
    { name: "Pastry Prep" },
    { name: "Potato Dishes" },
    { name: "Poultry" },
    { name: "Poultry and Game" },
    { name: "Preserves" },
    { name: "Pulse, Grains" },
    { name: "Sauces" },
    { name: "Shellfish" },
    { name: "Soups" },
    { name: "Starch" },
    { name: "Stocks and Soups" },
];


const recipesToAdd = [
  { name: "Custard Pie", categoryName: "Pastry, Tarts & Pies" },
  { name: "Lemon Pie", categoryName: "Pastry, Tarts & Pies" },
  { name: "Pumpkin Pie", categoryName: "Pastry, Tarts & Pies" },
  { name: "Lemon Meringue", categoryName: "Pastry, Tarts & Pies" },
  { name: "Pineapple Meringue I", categoryName: "Pastry, Tarts & Pies" },
  { name: "Pineapple Meringue II", categoryName: "Pastry, Tarts & Pies" },
  { name: "Meat Samoosas", categoryName: "Pastry Prep" },
  { name: "Pizza", categoryName: "Dough" },
  { name: "Puff Pastry", categoryName: "Pastries" },
  { name: "Scones", categoryName: "Dough" },
  { name: "Short Crust", categoryName: "Dough" },
  { name: "Puri Bread", categoryName: "Breads" },
  { name: "Indian Thread Bread", categoryName: "Breads" },
  { name: "Puri", categoryName: "Breads" },
  { name: "Muffins", categoryName: "Cakes & Biscuits" },
  { name: "Vetkoek", categoryName: "Dough" },
  { name: "Chocolate Raspberry and Hazelnut Roulade", categoryName: "Desserts" },
  { name: "Chocolate Nut - Fruit Cake", categoryName: "Cakes & Biscuits" },
  { name: "Madeiras", categoryName: "Cakes & Biscuits" },
  { name: "Mosbolletjies", categoryName: "Cakes & Biscuits" },
  { name: "Rusks", categoryName: "Cakes & Biscuits" },
  { name: "Chocolate Cake", categoryName: "Cakes & Biscuits" },
  { name: "Chocolate Mousse", categoryName: "Desserts" },
  { name: "Red Velvet Cake", categoryName: "Cakes & Biscuits" },
  { name: "Spiced Bread Biscuits", categoryName: "Cakes & Biscuits" },
  { name: "Strawberry Torte", categoryName: "Desserts" },
  { name: "Sugar Syrup", categoryName: "Sauces" },
  { name: "Swedish Tea Ring", categoryName: "Cakes & Biscuits" },
  { name: "Basic Lemon Icing", categoryName: "Sauces" },
  { name: "Kiwi Coffee Cake", categoryName: "Cakes & Biscuits" },
  { name: "Kiwi Tart", categoryName: "Desserts" },
  { name: "Black Ice Cream", categoryName: "Desserts" },
  { name: "Cheese Straws", categoryName: "Pastries" },
  { name: "Chocolate Whipped Cream", categoryName: "Desserts" },
];

/**
 * This function demonstrates how to safely import data.
 * It first fetches existing data to avoid creating duplicates.
 * You can adapt this pattern for your own data import needs.
 */
async function seedCourseTypes() {
    const courseTypesCollection = collection(db, 'course-types');
    const snapshot = await getDocs(courseTypesCollection);
    const existingCourseTypes = snapshot.docs.map(doc => doc.data().name.toLowerCase());

    console.log('Seeding course types...');

    for (const courseType of courseTypesToAdd) {
        if (!existingCourseTypes.includes(courseType.name.toLowerCase())) {
            try {
                await addDoc(courseTypesCollection, courseType);
                console.log(`Added course type: "${courseType.name}"`);
            } catch (error) {
                console.error(`Error adding course type "${courseType.name}":`, error);
            }
        } else {
            console.log(`Course type "${courseType.name}" already exists. Skipping.`);
        }
    }
    console.log('Course type seeding complete.');
}

async function seedRecipeCategories() {
    const recipeCategoriesCollection = collection(db, 'recipe-categories');
    const snapshot = await getDocs(recipeCategoriesCollection);
    const existingCategories = snapshot.docs.map(doc => doc.data().name.toLowerCase());

    console.log('Seeding recipe categories...');
    for (const category of recipeCategoriesToAdd) {
        const categoryName = (category.name || (category as any).name_s).trim();
        if (!existingCategories.includes(categoryName.toLowerCase())) {
            try {
                await addDoc(recipeCategoriesCollection, { name: categoryName });
                console.log(`Added recipe category: "${categoryName}"`);
                existingCategories.push(categoryName.toLowerCase()); // Add to list to prevent re-adding in same run
            } catch (error) {
                console.error(`Error adding recipe category "${categoryName}":`, error);
            }
        } else {
            console.log(`Recipe category "${categoryName}" already exists. Skipping.`);
        }
    }
    console.log('Recipe category seeding complete.');
}


async function seedRecipes() {
    const recipesCollection = collection(db, 'recipes');
    const categoriesCollection = collection(db, 'recipe-categories');

    console.log('Seeding recipes...');

    for (const recipe of recipesToAdd) {
        const recipeName = (recipe.name || (recipe as any).name_s).trim();
        const categoryName = (recipe.categoryName || (recipe as any).categoryName_s || '').trim().replace(/_/g, ' ');

        // Check if recipe already exists
        const recipeQuery = query(recipesCollection, where('name', '==', recipeName));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            // Find the category to link
            const categoryQuery = query(categoriesCollection, where('name', '==', categoryName));
            const categorySnapshot = await getDocs(categoryQuery);

            if (!categorySnapshot.empty) {
                const categoryDoc = categorySnapshot.docs[0];
                const categoryData = { id: categoryDoc.id, name: categoryDoc.data().name };

                const newRecipe = {
                    name: recipeName,
                    description: `A delicious recipe for ${recipeName}. Method and other details to follow.`,
                    category: categoryData,
                    ingredients: [],
                    courseIds: [],
                    method: [],
                    notes: []
                };

                try {
                    await addDoc(recipesCollection, newRecipe);
                    console.log(`Added recipe: "${recipeName}"`);
                } catch (error) {
                    console.error(`Error adding recipe "${recipeName}":`, error);
                }
            } else {
                console.log(`Category "${categoryName}" not found for recipe "${recipeName}". Skipping.`);
            }
        } else {
            console.log(`Recipe "${recipeName}" already exists. Skipping.`);
        }
    }
    console.log('Recipe seeding complete.');
}


async function seedAll() {
    await seedCourseTypes();
    await seedRecipeCategories();
    await seedRecipes();
}

seedAll().then(() => {
    console.log('All seeding complete.');
    process.exit(0);
}).catch(error => {
    console.error('An error occurred during seeding:', error);
    process.exit(1);
});
