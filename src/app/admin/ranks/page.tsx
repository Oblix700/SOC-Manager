
import { getRanks } from '@/lib/firebase/ranks';
import { MainLayout } from '@/components/main-layout';
import { RanksClient } from './ranks-client';

export default async function RanksPage() {
  const ranks = await getRanks();

  return (
    <MainLayout>
      <RanksClient initialRanks={ranks} />
    </MainLayout>
  );
}
