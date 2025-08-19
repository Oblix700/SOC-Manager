
import { getCourseTypes } from '@/lib/firebase/course-types';
import { CourseTypesClient } from './course-types-client';

export default async function CourseTypesPage() {
  const courseTypes = await getCourseTypes();

  return (
      <CourseTypesClient initialCourseTypes={courseTypes} />
  );
}
