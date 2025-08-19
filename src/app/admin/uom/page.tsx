
import { getUoms } from '@/lib/firebase/uoms';
import { UomClient } from './uom-client';

export default async function UomPage() {
  const uoms = await getUoms();

  return (
      <UomClient initialUoms={uoms} />
  );
}
