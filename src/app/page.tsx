
import { getDashboardData } from '@/lib/firebase/data-service';
import { MainLayout } from '@/components/main-layout';
import { DashboardClient } from './dashboard-client';

export default async function DashboardPage() {
  const { recipes, lowStockItems } = await getDashboardData();
  
  return (
    <MainLayout>
      <DashboardClient allRecipes={recipes} lowStockItems={lowStockItems} />
    </MainLayout>
  );
}
