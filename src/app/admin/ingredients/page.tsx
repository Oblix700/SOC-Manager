
import { getIngredients } from '@/lib/firebase/ingredients';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import { IngredientsClient } from './ingredients-client';

export default async function IngredientsPage() {
  const [ingredients, categories] = await Promise.all([
    getIngredients(),
    getIngredientCategories()
  ]);

  return (
      <IngredientsClient initialIngredients={ingredients} initialCategories={categories} />
  );
}
