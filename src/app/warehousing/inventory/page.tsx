
import { getIngredients } from '@/lib/firebase/ingredients';
import { getUoms } from '@/lib/firebase/uoms';
import { InventoryClient } from './inventory-client';

export default async function InventoryPage() {
    const [ingredients, uoms] = await Promise.all([
        getIngredients(),
        getUoms()
    ]);

    return (
        <InventoryClient initialIngredients={ingredients} initialUoms={uoms} />
    );
}
