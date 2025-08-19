
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import { IngredientCategoriesClient } from './ingredient-categories-client';

export default async function IngredientCategoriesPage() {
  const categories = await getIngredientCategories();

  return (
      <IngredientCategoriesClient initialCategories={categories} />
  );
}
