
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import { MainLayout } from '@/components/main-layout';
import { IngredientCategoriesClient } from './ingredient-categories-client';

export default async function IngredientCategoriesPage() {
  const categories = await getIngredientCategories();

  return (
    <MainLayout>
      <IngredientCategoriesClient initialCategories={categories} />
    </MainLayout>
  );
}
