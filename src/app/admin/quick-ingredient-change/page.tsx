
import { getIngredients } from '@/lib/firebase/ingredients';
import { getRecipes } from '@/lib/services/recipe-service';
import { QuickIngredientChangeClient } from './quick-ingredient-change-client';

export default async function QuickIngredientChangePage() {
    // Fetch all recipes without pagination for this specific tool
    const { recipes } = await getRecipes({ disablePagination: true });
    const masterIngredients = await getIngredients();

    return (
        <QuickIngredientChangeClient
            initialRecipes={recipes}
            initialMasterIngredients={masterIngredients}
        />
    );
}
