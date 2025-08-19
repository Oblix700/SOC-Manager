
import { getIngredients } from '@/lib/firebase/ingredients';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import { MainLayout } from '@/components/main-layout';
import { IngredientsClient } from './ingredients-client';

export default async function IngredientsPage() {
  const [ingredients, categories] = await Promise.all([
    getIngredients(),
    getIngredientCategories()
  ]);

  return (
    <MainLayout>
      <IngredientsClient initialIngredients={ingredients} initialCategories={categories} />
    </MainLayout>
  );
}
