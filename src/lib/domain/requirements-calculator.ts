
import type { Recipe, IngredientAdmin, RecipeIngredient, PackSize, UOM } from '@/lib/types';

/**
 * Aggregates all ingredients from a list of selected recipes, accounting for sub-recipes and student count.
 * @param selectedRecipeIds - An array of recipe IDs to include in the calculation.
 * @param studentCount - The number of students the recipes are for.
 * @param allRecipes - A complete list of all available recipes to resolve sub-recipe ingredients.
 * @returns A Map where the key is the ingredient ID and the value is the total required quantity and its UOM.
 */
export function aggregateIngredients(
    selectedRecipeIds: string[],
    studentCount: number,
    allRecipes: Recipe[]
): Map<string, { total: number; uom: UOM | (string & {}) }> {
    const ingredientTotals = new Map<string, { total: number; uom: UOM | (string & {}) }>();

    function processRecipe(recipe: Recipe, multiplier: number) {
        recipe.ingredients.forEach(ing => {
            if (ing.type === 'recipe') {
                const subRecipe = allRecipes.find(r => r.id === ing.id);
                if (subRecipe) {
                    processRecipe(subRecipe, multiplier * ing.quantity);
                }
            } else if (ing.type === 'ingredient') {
                const existing = ingredientTotals.get(ing.id);
                if (existing) {
                    // This simple aggregation assumes UOMs are the same. A real implementation would need a conversion system.
                    existing.total += ing.quantity * multiplier;
                } else {
                    ingredientTotals.set(ing.id, { total: ing.quantity * multiplier, uom: ing.uom });
                }
            }
        });
    }
    
    const selectedRecipes = allRecipes.filter(r => selectedRecipeIds.includes(r.id));
    // For this simple case, we assume each recipe is for one person, so we multiply by student count.
    selectedRecipes.forEach(recipe => processRecipe(recipe, studentCount));

    return ingredientTotals;
};

/**
 * Determines the most efficient packaging to buy based on the required quantity.
 * @param ingredient - The master ingredient object, which includes its available pack sizes.
 * @param requiredQty - The total quantity required for a course.
 * @returns An object containing the recommended packaging and the number of those packages to buy.
 */
export const determineBestPackaging = (ingredient: IngredientAdmin, requiredQty: number): { recommendedPack: PackSize, qtyToBuy: number } => {
    const defaultPack: PackSize = { size: 1, uom: 'each' };
    if (!ingredient.packSizes || ingredient.packSizes.length === 0) {
        return { recommendedPack: defaultPack, qtyToBuy: Math.ceil(requiredQty) };
    }

    // Attempt to find a pack size that is larger than or equal to the required quantity.
    const suitablePacks = ingredient.packSizes.filter(p => p.size >= requiredQty);
    let bestPack: PackSize;

    if (suitablePacks.length > 0) {
        // If there are packs large enough, choose the smallest of them to minimize waste.
        bestPack = suitablePacks.sort((a, b) => a.size - b.size)[0];
    } else {
        // If no single pack is large enough, choose the largest available pack to minimize the number of packages.
        bestPack = [...ingredient.packSizes].sort((a, b) => b.size - a.size)[0];
    }
    
    // Calculate how many of the "best pack" are needed.
    const qtyToBuy = Math.ceil(requiredQty / bestPack.size);
    
    return { recommendedPack: bestPack, qtyToBuy };
}
