
import { getRecipesPageData } from '@/lib/firebase/data-service';
import { RecipesClient } from './recipes-client';
import { getRecipes } from '@/lib/firebase/recipes';

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const categoryId = typeof searchParams.category === 'string' ? searchParams.category : undefined;
  const courseId = typeof searchParams.course === 'string' ? searchParams.course : undefined;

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
