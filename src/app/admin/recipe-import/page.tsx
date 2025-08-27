
import { getCourseTypes } from '@/lib/firebase/course-types';
import { ImportClient } from './import-client';

export default async function RecipeImportPage() {
    const courseTypes = await getCourseTypes();

    return <ImportClient courseTypes={courseTypes} />;
}
