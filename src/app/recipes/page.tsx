
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';

// NOTE: This is a Server Component. It fetches static data once.
// The actual filtering and fetching of recipes based on searchParams is now
// handled by the RecipesClient component on the client-side.
export default async function RecipesPage() {
  const {
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  return (
      <RecipesClient
        initialMasterIngredients={masterIngredients}
        initialCourseList={courseList}
        initialRecipeCategoryList={recipeCategoryList}
        initialUomList={uomList}
        initialIngredientCategoryList={ingredientCategoryList}
      />
  );
}
