
import { getDashboardData } from '@/lib/firebase/data-service';
import { DashboardClient } from './dashboard-client';

export default async function DashboardPage() {
  const { recipes, lowStockItems, recipeCount } = await getDashboardData();
  
  return (
    <DashboardClient allRecipes={recipes} lowStockItems={lowStockItems} recipeCount={recipeCount} />
  );
}
