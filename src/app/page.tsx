
import { getRecipes } from '@/lib/firebase/recipes';
import type { Recipe } from '@/lib/types';
import { MainLayout } from '@/components/main-layout';
import { DashboardClient } from './dashboard-client';

export default async function DashboardPage() {
  // Fetch data on the server
  const allRecipes: Recipe[] = await getRecipes();
  
  // In a real app, you'd fetch this from a database
  const lowStockItems = [];

  return (
    <MainLayout>
      <DashboardClient allRecipes={allRecipes} lowStockItems={lowStockItems} />
    </MainLayout>
  );
}
