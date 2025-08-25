
import { getRecipes } from './recipes';
import { getIngredients } from './ingredients';
import { getCourses } from './courses';
import { getRecipeCategories } from './recipe-categories';
import { getUoms } from './uoms';
import { getIngredientCategories } from './ingredient-categories';
import { getPersonnel, getEnrollments, getRanks } from './personnel';

// This function fetches data for the main dashboard.
export async function getDashboardData() {
    const [recipes] = await Promise.all([
        getRecipes({ limit: 2 }), // Fetch only the 2 most recent recipes for the dashboard
        // In a real app, you'd fetch low stock items here
    ]);
    const lowStockItems = [];
    return { recipes, lowStockItems };
}

export async function getRecipePageData(id: string) {
    const [recipe, allIngredients, allRecipes] = await Promise.all([
        getRecipes().then(all => all.find(r => r.id === id) || null),
        getIngredients(),
        getRecipes()
    ]);
    return { recipe, allIngredients, allRecipes };
}

export async function getRecipesPageData() {
    const [
      ingredientsData,
      coursesData,
      recipeCategoriesData,
      uomsData,
      ingredientCategoriesData
    ] = await Promise.all([
      getIngredients(),
      getCourses(),
      getRecipeCategories(),
      getUoms(),
      getIngredientCategories()
    ]);

    return {
        masterIngredients: ingredientsData,
        courseList: coursesData,
        recipeCategoryList: recipeCategoriesData,
        uomList: uomsData,
        ingredientCategoryList: ingredientCategoriesData
    };
}
