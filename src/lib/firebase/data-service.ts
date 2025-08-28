import { getRecipe, getRecipes, getRecipesCount } from '../services/recipe-service';
import { getIngredients } from './ingredients';
import { getCourses } from './courses';
import { getRecipeCategories } from './recipe-categories';
import { getUoms } from './uoms';
import { getIngredientCategories } from './ingredient-categories';
import { getPersonnel, getEnrollments, getRanks } from './personnel';
import { getCourseTypes } from './course-types';

export async function getDashboardData() {
    const [
        { recipes },
        recipeCount
    ] = await Promise.all([
        getRecipes({ limit: 2 }),
        getRecipesCount()
    ]);
    
    // In a real app, you'd fetch low stock items here
    const lowStockItems = [];
    
    return { recipes, lowStockItems, recipeCount };
}

export async function getRecipePageData(id: string) {
    // Optimized to fetch only what's necessary for the page
    // No longer fetches all recipes to prevent server overload
    const [recipe, allIngredients] = await Promise.all([
        getRecipe(id),
        getIngredients(),
    ]);

    // Pass an empty array for allRecipes as it's too large to fetch here.
    // The client component will handle any missing sub-recipe names gracefully.
    return { recipe, allIngredients, allRecipes: [] };
}

export async function getRecipesPageData() {
    const [
      ingredientsData,
      courseTypesData,
      recipeCategoriesData,
      uomsData,
      ingredientCategoriesData
    ] = await Promise.all([
      getIngredients(),
      getCourseTypes(),
      getRecipeCategories(),
      getUoms(),
      getIngredientCategories()
    ]);

    return {
        masterIngredients: ingredientsData,
        courseTypeList: courseTypesData,
        recipeCategoryList: recipeCategoriesData,
        uomList: uomsData,
        ingredientCategoryList: ingredientCategoriesData
    };
}
