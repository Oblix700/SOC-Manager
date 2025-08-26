
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';
import { getRecipes } from '@/lib/services/recipe-service';

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const {
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  // Safely access searchParams using the .get() method.
  const categoryId = searchParams.get('category') as string | undefined;
  const courseId = searchParams.get('course') as string | undefined;
  const startAfterDocId = searchParams.get('startAfter') as string | undefined;

  const { recipes, hasMore, lastDocId } = await getRecipes({ 
    categoryId: categoryId, 
    courseId: courseId, 
    startAfterDocId: startAfterDocId 
  });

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
