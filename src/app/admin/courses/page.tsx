
import { getCourses } from '@/lib/firebase/courses';
import { getPersonnel } from '@/lib/firebase/personnel';
import { getCourseTypes } from '@/lib/firebase/course-types';
import { CoursesClient } from './courses-client';

export default async function CoursesPage() {
  const [coursesData, personnelData, courseTypesData] = await Promise.all([
      getCourses(),
      getPersonnel(),
      getCourseTypes(),
  ]);

  return (
      <CoursesClient
        initialCourses={coursesData}
        initialPersonnel={personnelData}
        initialCourseTypes={courseTypesData}
      />
  );
}
