
import * as React from 'react';
import { getRecipePageData } from '@/lib/firebase/data-service';
import { RecipeDetailClient } from './recipe-detail-client';

export default async function RecipePage({ params }: { params: { id: string } }) {
  const { recipe, allIngredients, allRecipes } = await getRecipePageData(params.id);

  if (!recipe) {
    return (
        <div className="text-center">Recipe not found.</div>
    );
  }

  return (
      <RecipeDetailClient 
        recipe={recipe} 
        allIngredients={allIngredients} 
        allRecipes={allRecipes} 
      />
  );
}
