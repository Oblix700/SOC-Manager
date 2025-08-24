
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';
import { getRecipes } from '@/lib/firebase/recipes';

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { category?: string; course?: string };
}) {
  const categoryId = searchParams.category;
  const courseId = searchParams.course;

  const {
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  const recipes = await getRecipes({ categoryId, courseId });

  return (
      <RecipesClient
        initialRecipes={recipes}
        initialMasterIngredients={masterIngredients}
        initialCourseList={courseList}
        initialRecipeCategoryList={recipeCategoryList}
        initialUomList={uomList}
        initialIngredientCategoryList={ingredientCategoryList}
        categoryFilter={categoryId}
        courseFilter={courseId}
      />
  );
}
