
import { getRecipeCategories } from '@/lib/firebase/recipe-categories';
import { MainLayout } from '@/components/main-layout';
import { RecipeCategoriesClient } from './recipe-categories-client';

export default async function RecipeCategoriesPage() {
  const categories = await getRecipeCategories();

  return (
    <MainLayout>
      <RecipeCategoriesClient initialCategories={categories} />
    </MainLayout>
  );
}
