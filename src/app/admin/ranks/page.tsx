
import { getRanks } from '@/lib/firebase/ranks';
import { RanksClient } from './ranks-client';

export default async function RanksPage() {
  const ranks = await getRanks();

  return (
      <RanksClient initialRanks={ranks} />
  );
}
