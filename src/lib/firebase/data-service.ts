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
    const [recipe, allIngredients, { recipes: allRecipes }] = await Promise.all([
        getRecipe(id),
        getIngredients(),
        getRecipes({ disablePagination: true })
    ]);
    return { recipe, allIngredients, allRecipes };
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
