
import { getRecipe, getRecipes } from '../services/recipe-service';
import { getIngredients } from './ingredients';
import { getCourses } from './courses';
import { getRecipeCategories } from './recipe-categories';
import { getUoms } from './uoms';
import { getIngredientCategories } from './ingredient-categories';
import { getPersonnel, getEnrollments, getRanks } from './personnel';

// This function fetches data for the main dashboard.
export async function getDashboardData() {
    const { recipes } = await getRecipes({ limit: 2 });
    // In a real app, you'd fetch low stock items here
    const lowStockItems = [];
    return { recipes, lowStockItems };
}

export async function getRecipePageData(id: string) {
    // Optimized to fetch only what's necessary for the page
    const [recipe, allIngredients, { recipes: allRecipes }] = await Promise.all([
        getRecipe(id), // Fetch the single recipe by its ID
        getIngredients(), // Still needed for resolving ingredient names
        getRecipes({ disablePagination: true }) // Fetch all for sub-recipe name resolution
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
