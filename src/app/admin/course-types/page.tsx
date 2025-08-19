
import { getCourseTypes } from '@/lib/firebase/course-types';
import { MainLayout } from '@/components/main-layout';
import { CourseTypesClient } from './course-types-client';

export default async function CourseTypesPage() {
  const courseTypes = await getCourseTypes();

  return (
    <MainLayout>
      <CourseTypesClient initialCourseTypes={courseTypes} />
    </MainLayout>
  );
}
