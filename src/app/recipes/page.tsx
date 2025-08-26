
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

  const { recipes, hasMore, lastDocId } = await getRecipes({ 
    categoryId: searchParams.category, 
    courseId: searchParams.course, 
    startAfterDocId: searchParams.startAfter 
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
        categoryFilter={searchParams.category}
        courseFilter={searchParams.course}
      />
  );
}
