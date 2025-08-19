
import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import { getRecipePageData } from '@/lib/firebase/data-service';
import { RecipeDetailClient } from './recipe-detail-client';

export default async function RecipePage({ params }: { params: { id: string } }) {
  const { recipe, allIngredients, allRecipes } = await getRecipePageData(params.id);

  if (!recipe) {
    return (
      <MainLayout>
        <div className="text-center">Recipe not found.</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <RecipeDetailClient 
        recipe={recipe} 
        allIngredients={allIngredients} 
        allRecipes={allRecipes} 
      />
    </MainLayout>
  );
}
