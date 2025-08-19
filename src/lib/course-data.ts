
import type { Course } from './types';

export const allCourses: Course[] = [
    { id: 'course-1', name: 'Professional Culinary Arts', courseTypeId: 'ct-1', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: ['enroll-1'] },
    { id: 'course-2', name: 'Artisan Bread Making', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: ['enroll-2'] },
    { id: 'course-3', name: 'Introduction to Pastry', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-2', 'user-3'], enrollmentIds: [] },
];
