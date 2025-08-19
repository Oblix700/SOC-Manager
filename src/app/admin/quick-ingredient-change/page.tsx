
import { getIngredients } from '@/lib/firebase/ingredients';
import { getRecipes } from '@/lib/firebase/recipes';
import { QuickIngredientChangeClient } from './quick-ingredient-change-client';

export default async function QuickIngredientChangePage() {
    const [recipes, masterIngredients] = await Promise.all([
        getRecipes(),
        getIngredients(),
    ]);

    return (
        <QuickIngredientChangeClient
            initialRecipes={recipes}
            initialMasterIngredients={masterIngredients}
        />
    );
}
