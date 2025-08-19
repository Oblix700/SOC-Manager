
import { getRecipeCategories } from '@/lib/firebase/recipe-categories';
import { RecipeCategoriesClient } from './recipe-categories-client';

export default async function RecipeCategoriesPage() {
  const categories = await getRecipeCategories();

  return (
      <RecipeCategoriesClient initialCategories={categories} />
  );
}
