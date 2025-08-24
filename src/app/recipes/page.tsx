
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';
import { getRecipes } from '@/lib/firebase/recipes';

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { [key:string]: string | string[] | undefined };
}) {
  const category = searchParams['category'];
  const course = searchParams['course'];
  const categoryId = typeof category === 'string' ? category : undefined;
  const courseId = typeof course === 'string' ? course : undefined;

  const {
    masterIngredients,
    courseList,
    recipeCategoryList,
    uomList,
    ingredientCategoryList
  } = await getRecipesPageData();

  // The recipes are now fetched based on the search params passed to the function.
  const recipes = await getRecipes({ categoryId, courseId });

  return (
      <RecipesClient
        initialRecipes={recipes}
        initialMasterIngredients={masterIngredients}
        initialCourseList={courseList}
        initialRecipeCategoryList={recipeCategoryList}
        initialUomList={uomList}
        initialIngredientCategoryList={ingredientCategoryList}
        categoryFilter={categoryId || 'all'}
        courseFilter={courseId || 'all'}
      />
  );
}
