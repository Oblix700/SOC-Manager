
import { getSavedRequirementLists } from '@/lib/services/requirements-service';
import { RequirementsListClient } from './requirements-list-client';

export default async function RequirementsListPage() {
  const requirementLists = await getSavedRequirementLists();

  return (
    <RequirementsListClient initialLists={requirementLists} />
  );
}
