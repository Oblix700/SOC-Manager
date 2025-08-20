
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from './firebase';

const courseTypesToAdd = [
    { name: 'Kitchen Hand Course', description: 'Basic culinary skills for kitchen assistants.' },
    { name: 'Chef Course', description: 'Advanced culinary training for aspiring chefs.' },
    { name: 'Cook Course', description: 'Intermediate culinary training for cooks.' },
];

const recipeCategoriesToAdd = [
    { name: "Pastry, Tarts & Pies" },
    { name: "Doughs" },
    { name: "Pastries" },
    { name: "Sauces" },
    { name: "Cakes & Biscuits" },
    { name: "Desserts" },
    { name: "Cold Dishes" },
    { name: "Cold Presentations" },
    { name: "Egg Dishes" },
    { name_s: "Farinaceous" },
    { name: "Fish" },
    { name: "Vegetable Garnishes" },
    { name: "Meat Dishes" },
    { name: "Poultry" },
    { name: "Preservation" },
    { name: "Stocks & Sauces" },
    { name: "Potato Dishes" },
    { name: "Soups" },
];

const recipesToAdd = [
  { name: "Custard Pie", categoryName: "Pastry, Tarts & Pies" },
  { name: "Lemon Pie", categoryName: "Pastry, Tarts & Pies" },
  { name: "Pumpkin Pie", categoryName: "Pastry, Tarts & Pies" },
  { name_s: "Lemon Meringue", categoryName: "Pastry, Tarts & Pies" },
  { name: "Pineapple Meringue I", categoryName: "Pastry, Tarts & Pies" },
  { name: "Pineapple Meringue II", categoryName: "Pastry, Tarts_& Pies" },
  { name: "Meat Samoosas", categoryName: "Doughs" },
  { name: "Pizza", categoryName: "Doughs" },
  { name: "Puff Pastry", categoryName: "Pastries" },
  { name: "Scones", categoryName: "Doughs" },
  { name: "Short Crust", categoryName: "Doughs" },
  { name: "Puri Bread", categoryName: "Doughs" },
  { name: "Indian Thread Bread", categoryName: "Doughs" },
  { name: "Puri", categoryName: "Doughs" },
  { name: "Muffins", categoryName: "Doughs" },
  { name: "Vetkoek", categoryName: "Doughs" },
  { name: "Pizza", categoryName: "Doughs" },
  { name: "Chocolate Raspberry and Hazelnut Roulade", categoryName: "Desserts" },
  { name: "Chocolate Nut - Fruit Cake", categoryName: "Cakes & Biscuits" },
  { name: "Madeiras", categoryName: "Cakes & Biscuits" },
  { name: "Mosbolletjies", categoryName: "Cakes & Biscuits" },
  { name: "Rusks", categoryName: "Cakes & Biscuits" },
  { name: "Scones", categoryName: "Cakes & Biscuits" },
  { name: "Chocolate Cake", categoryName: "Cakes & Biscuits" },
  { name: "Chocolate Mousse", categoryName: "Desserts" },
  { name: "Red Velvet Cake", categoryName: "Cakes & Biscuits" },
  { name: "Spiced Bread Biscuits", categoryName: "Cakes & Biscuits" },
  { name: "Strawberry Torte", categoryName: "Desserts" },
  { name: "Sugar Syrup", categoryName: "Sauces" },
  { name: "Swedish Tea Ring", categoryName_s: "Cakes & Biscuits" },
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
        if (!existingCategories.includes(category.name.toLowerCase())) {
            try {
                await addDoc(recipeCategoriesCollection, category);
                console.log(`Added recipe category: "${category.name}"`);
            } catch (error) {
                console.error(`Error adding recipe category "${category.name}":`, error);
            }
        } else {
            console.log(`Recipe category "${category.name}" already exists. Skipping.`);
        }
    }
    console.log('Recipe category seeding complete.');
}

async function seedRecipes() {
    const recipesCollection = collection(db, 'recipes');
    const categoriesCollection = collection(db, 'recipe-categories');

    console.log('Seeding recipes...');

    for (const recipe of recipesToAdd) {
        // Check if recipe already exists
        const recipeQuery = query(recipesCollection, where('name', '==', recipe.name));
        const recipeSnapshot = await getDocs(recipeQuery);

        if (recipeSnapshot.empty) {
            // Find the category to link
            const categoryQuery = query(categoriesCollection, where('name', '==', recipe.categoryName));
            const categorySnapshot = await getDocs(categoryQuery);

            if (!categorySnapshot.empty) {
                const categoryDoc = categorySnapshot.docs[0];
                const categoryData = { id: categoryDoc.id, name: categoryDoc.data().name };

                const newRecipe = {
                    name: recipe.name,
                    description: `A delicious recipe for ${recipe.name}. Method and other details to follow.`,
                    category: categoryData,
                    ingredients: [],
                    courseIds: [],
                    method: [],
                    notes: []
                };

                try {
                    await addDoc(recipesCollection, newRecipe);
                    console.log(`Added recipe: "${recipe.name}"`);
                } catch (error) {
                    console.error(`Error adding recipe "${recipe.name}":`, error);
                }
            } else {
                console.log(`Category "${recipe.categoryName}" not found for recipe "${recipe.name}". Skipping.`);
            }
        } else {
            console.log(`Recipe "${recipe.name}" already exists. Skipping.`);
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
