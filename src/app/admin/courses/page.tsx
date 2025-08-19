
import { getCourses } from '@/lib/firebase/courses';
import { getPersonnel, getEnrollments } from '@/lib/firebase/personnel';
import { getCourseTypes } from '@/lib/firebase/course-types';
import type { Course, Personnel, Enrollment, CourseType } from '@/lib/types';
import { MainLayout } from '@/components/main-layout';
import { CoursesClient } from './courses-client';

export default async function CoursesPage() {
  const [coursesData, personnelData, courseTypesData, enrollmentsData] = await Promise.all([
      getCourses(),
      getPersonnel(),
      getCourseTypes(),
      getEnrollments()
  ]);

  return (
    <MainLayout>
      <CoursesClient
        initialCourses={coursesData}
        initialPersonnel={personnelData}
        initialCourseTypes={courseTypesData}
        initialEnrollments={enrollmentsData}
      />
    </MainLayout>
  );
}
