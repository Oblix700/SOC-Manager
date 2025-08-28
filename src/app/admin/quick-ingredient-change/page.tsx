
import { getIngredients } from '@/lib/firebase/ingredients';
import { QuickIngredientChangeClient } from './quick-ingredient-change-client';

export default async function QuickIngredientChangePage() {
    const masterIngredients = await getIngredients();

    return (
        <QuickIngredientChangeClient
            initialMasterIngredients={masterIngredients}
        />
    );
}

