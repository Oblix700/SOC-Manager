
import { getIngredients } from '@/lib/firebase/ingredients';
import { getUoms } from '@/lib/firebase/uoms';
import { MainLayout } from '@/components/main-layout';
import { PackagingClient } from './packaging-client';

export default async function PackagingPage() {
  const [ingredientsData, uomsData] = await Promise.all([getIngredients(), getUoms()]);

  return (
    <MainLayout>
      <PackagingClient initialIngredients={ingredientsData} initialUoms={uomsData} />
    </MainLayout>
  );
}
