
import { getPersonnel, getRanks } from '@/lib/firebase/personnel';
import { MainLayout } from '@/components/main-layout';
import { PersonnelClient } from './personnel-client';

export default async function PersonnelPage() {
  const [personnel, ranks] = await Promise.all([getPersonnel(), getRanks()]);

  return (
    <MainLayout>
      <PersonnelClient initialPersonnel={personnel} initialRanks={ranks} />
    </MainLayout>
  );
}
