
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
  const categoryId = typeof searchParams.category === 'string' ? searchParams.category : undefined;
  const courseId = typeof searchParams.course === 'string' ? searchParams.course : undefined;
  const startAfterDocId = typeof searchParams.startAfter === 'string' ? searchParams.startAfter : undefined;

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
