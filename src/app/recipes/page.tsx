
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { MainLayout } from '@/components/main-layout';
import { RecipesClient } from './recipes-client';

export default async function RecipesPage() {
  const { 
    recipes,
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  return (
    <MainLayout>
      <RecipesClient
        initialRecipes={recipes}
        initialMasterIngredients={masterIngredients}
        initialCourseList={courseList}
        initialRecipeCategoryList={recipeCategoryList}
        initialUomList={uomList}
        initialIngredientCategoryList={ingredientCategoryList}
      />
    </MainLayout>
  );
}
