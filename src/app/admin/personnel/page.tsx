
import { getPersonnel, getRanks } from '@/lib/firebase/personnel';
import { PersonnelClient } from './personnel-client';

export default async function PersonnelPage() {
  const [personnel, ranks] = await Promise.all([getPersonnel(), getRanks()]);

  return (
      <PersonnelClient initialPersonnel={personnel} initialRanks={ranks} />
  );
}
