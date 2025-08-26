
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';
import { getRecipes } from '@/lib/services/recipe-service';

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { category?: string; course?: string; startAfter?: string };
}) {
  const {
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  // Safely access searchParams by first assigning them to variables.
  const categoryId = searchParams.category;
  const courseId = searchParams.course;
  const startAfterDocId = searchParams.startAfter;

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
