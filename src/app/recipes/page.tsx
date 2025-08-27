import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';

export default async function RecipesPage() {
  const {
    masterIngredients,
    courseTypeList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  return (
      <RecipesClient
        initialMasterIngredients={masterIngredients}
        initialCourseTypeList={courseTypeList}
        initialRecipeCategoryList={recipeCategoryList}
        initialUomList={uomList}
        initialIngredientCategoryList={ingredientCategoryList}
      />
  );
}
