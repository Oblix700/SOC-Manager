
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
        getRecipes(),
        // In a real app, you'd fetch low stock items here
    ]);
    const lowStockItems = [];
    return { recipes, lowStockItems };
}

export async function getRecipePageData(recipeId: string) {
    const [recipe, allIngredients, allRecipes] = await Promise.all([
        getRecipes().then(all => all.find(r => r.id === recipeId) || null),
        getIngredients(),
        getRecipes()
    ]);
    return { recipe, allIngredients, allRecipes };
}

export async function getRecipesPageData() {
    const [
      recipesData,
      ingredientsData,
      coursesData,
      recipeCategoriesData,
      uomsData,
      ingredientCategoriesData
    ] = await Promise.all([
      getRecipes(),
      getIngredients(),
      getCourses(),
      getRecipeCategories(),
      getUoms(),
      getIngredientCategories()
    ]);

    return {
        recipes: recipesData,
        masterIngredients: ingredientsData,
        courseList: coursesData,
        recipeCategoryList: recipeCategoriesData,
        uomList: uomsData,
        ingredientCategoryList: ingredientCategoriesData
    };
}
