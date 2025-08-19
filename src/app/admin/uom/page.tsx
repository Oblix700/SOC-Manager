
import { getUoms } from '@/lib/firebase/uoms';
import { MainLayout } from '@/components/main-layout';
import { UomClient } from './uom-client';

export default async function UomPage() {
  const uoms = await getUoms();

  return (
    <MainLayout>
      <UomClient initialUoms={uoms} />
    </MainLayout>
  );
}
