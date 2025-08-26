
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';
import { getRecipes } from '@/lib/services/recipe-service';

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { category?: string; course?: string; startAfter?: string };
}) {
  const { category: categoryId, course: courseId, startAfter: startAfterDocId } = searchParams;

  const {
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  const { recipes, hasMore, lastDocId } = await getRecipes({ categoryId, courseId, startAfterDocId });

  return (
      <RecipesClient
        initialRecipes={recipes}
        initialHasMore={hasMore}
        initialLastDocId={lastDocId}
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
