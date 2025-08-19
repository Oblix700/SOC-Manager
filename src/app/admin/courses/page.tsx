
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getCourses, addCourse, updateCourse, deleteCourse } from '@/lib/firebase/courses';
import { getPersonnel } from '@/lib/firebase/personnel';
import { getCourseTypes } from '@/lib/firebase/course-types';
import { allEnrollments } from '@/lib/data';
import type { Course, Personnel, Enrollment, CourseType } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2, Users, Loader2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { useToast } from "@/hooks/use-toast";


const courseSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Course name is required.'),
  courseTypeId: z.string().min(1, 'Course Type is required.'),
  programManagerId: z.string().min(1, 'Program Manager is required.'),
  facilitatorIds: z.array(z.string()).min(1, 'At least one facilitator is required.'),
});

type CourseFormValues = z.infer<typeof courseSchema>;

const getPersonnelName = (id: string, personnelList: Personnel[]) => {
  const person = personnelList.find(p => p.id === id);
  return person ? `${person.rank} ${person.initials} ${person.surname}` : 'Unknown';
}

function CourseDialog({
  course,
  onSave,
  children,
  personnelList,
  courseTypeList
}: {
  course?: Course;
  onSave: (data: Course) => void;
  children: React.ReactNode;
  personnelList: Personnel[];
  courseTypeList: CourseType[];
}) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = React.useState(false);

  const programManagers = personnelList.filter(p => p.role === 'Program Manager');
  const facilitators = personnelList.filter(p => p.role === 'Facilitator');

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: course || {
      name: '',
      courseTypeId: '',
      programManagerId: '',
      facilitatorIds: [],
    },
  });

  const onSubmit = async (data: CourseFormValues) => {
    try {
        const courseData = { ...data, enrollmentIds: course?.enrollmentIds || [] };
        if (course?.id) {
            await updateCourse(course.id, courseData);
            onSave({ ...course, ...courseData });
            toast({ title: "Success", description: "Course updated successfully." });
        } else {
            const newCourse = await addCourse(courseData);
            onSave(newCourse);
            toast({ title: "Success", description: "Course added successfully." });
        }
        setIsOpen(false);
        form.reset();
    } catch (error) {
        console.error("Failed to save course:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save course." });
    }
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(course || {
        name: '',
        courseTypeId: '',
        programManagerId: '',
        facilitatorIds: [],
      });
    }
  }, [isOpen, course, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{course ? 'Edit' : 'Add'} Course</DialogTitle>
          <DialogDescription>
            {course ? 'Update the details of the course.' : 'Add a new course to the list.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Course Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="courseTypeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Course Type</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a course type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {courseTypeList.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="programManagerId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Program Manager</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a manager" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {programManagers.map((manager) => (
                        <SelectItem key={manager.id} value={manager.id}>
                          {`${manager.rank} ${manager.initials} ${manager.surname}`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="facilitatorIds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Facilitators</FormLabel>
                   <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <div className="flex gap-1 flex-wrap">
                            {field.value.length === 0 && 'Select facilitators'}
                            {field.value.slice(0, 2).map((id) => (
                              <Badge key={id} variant="secondary">{getPersonnelName(id, personnelList)}</Badge>
                            ))}
                            {field.value.length > 2 && <Badge variant="outline">+{field.value.length - 2}</Badge>}
                          </div>
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-[300px] p-0" align="start">
                      <Command>
                        <CommandInput placeholder="Search facilitators..." />
                        <CommandList>
                          <CommandEmpty>No results found.</CommandEmpty>
                          <CommandGroup>
                            {facilitators.map((facilitator) => (
                              <CommandItem
                                key={facilitator.id}
                                onSelect={() => {
                                  const newValue = field.value.includes(facilitator.id)
                                    ? field.value.filter((id) => id !== facilitator.id)
                                    : [...field.value, facilitator.id];
                                  field.onChange(newValue);
                                }}
                              >
                                <Checkbox
                                  checked={field.value.includes(facilitator.id)}
                                  className="mr-2"
                                />
                                <span>{`${facilitator.rank} ${facilitator.initials} ${facilitator.surname}`}</span>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function ViewStudentsDialog({ course, students, enrollments, children }: { course: Course, students: Personnel[], enrollments: Enrollment[], children: React.ReactNode }) {
    const [isOpen, setIsOpen] = React.useState(false);

    const courseEnrollments = enrollments.filter(e => e.courseId === course.id);
    const courseStudents = courseEnrollments.map(e => {
        const student = students.find(s => s.id === e.studentId);
        return {
            id: student?.id,
            name: student ? `${student.surname}, ${student.initials}` : 'Unknown Student',
            studentCourseNumber: e.studentCourseNumber,
            results: e.results,
        }
    }).filter(s => s.id);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Student Enrollment for {course.name}</DialogTitle>
                     <DialogDescription>
                        A list of all students enrolled in this course and their results.
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Course #</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Results</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {courseStudents.length > 0 ? courseStudents.map(student => (
                                <TableRow key={student.id}>
                                    <TableCell>{student.studentCourseNumber}</TableCell>
                                    <TableCell>{student.name}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col gap-1">
                                            {student.results?.length > 0 ? student.results?.map((r, i) => (
                                                <Badge key={i} variant="outline" className="w-fit">
                                                    {r.examName}: <span className="font-semibold ml-1">{r.score}%</span>
                                                </Badge>
                                            )) : <span className="text-muted-foreground text-xs">No results recorded</span>}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center h-24">No students enrolled in this course.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
                 <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline">Close</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function CoursesPage() {
  const { toast } = useToast();
  const [courseList, setCourseList] = React.useState<Course[]>([]);
  const [personnelList, setPersonnelList] = React.useState<Personnel[]>([]);
  const [enrollmentList, setEnrollmentList] = React.useState<Enrollment[]>([]);
  const [courseTypeList, setCourseTypeList] = React.useState<CourseType[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  
  React.useEffect(() => {
    const fetchCourses = async () => {
        try {
            const data = await getCourses();
            setCourseList(data);
        } catch (error) {
            console.error("Failed to fetch courses:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to fetch courses." });
        }
    }
    const fetchPersonnel = async () => {
        try {
            const data = await getPersonnel();
            setPersonnelList(data);
        } catch (error) {
            console.error("Failed to fetch personnel:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to fetch personnel." });
        }
    }
    const fetchCourseTypes = async () => {
        try {
            const data = await getCourseTypes();
            setCourseTypeList(data);
        } catch (error) {
            console.error("Failed to fetch course types:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to fetch course types." });
        }
    }

    const loadAllData = async () => {
        setIsLoading(true);
        await Promise.all([fetchCourses(), fetchPersonnel(), fetchCourseTypes()]);
        setEnrollmentList(allEnrollments); // Using mock data for now
        setIsLoading(false);
    }
    loadAllData();
  }, [toast]);
  
  const handleSave = (savedCourse: Course) => {
    setCourseList(prevList => {
      const isEditing = prevList.some(c => c.id === savedCourse.id);
      if (isEditing) {
        return prevList.map(c => c.id === savedCourse.id ? savedCourse : c);
      } else {
        return [...prevList, savedCourse].sort((a,b) => a.name.localeCompare(b.name));
      }
    });
  }

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this course?')) {
      const courseToDelete = courseList.find(c => c.id === id);
      try {
        await deleteCourse(id);
        setCourseList(prevList => prevList.filter(c => c.id !== id));
        if (courseToDelete) {
          toast({ title: "Success", description: `Course "${courseToDelete.name}" deleted.` });
        }
      } catch (error) {
         toast({ variant: "destructive", title: "Error", description: "Failed to delete course." });
      }
    }
  }

  const getCourseTypeName = (id: string) => courseTypeList.find(ct => ct.id === id)?.name || 'Unknown Type';
  const students = personnelList.filter(p => p.role === 'Student');
  
  if (isLoading) {
    return <MainLayout>
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    </MainLayout>
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Course Management</CardTitle>
            <CardDescription>
              Manage courses and assign personnel.
            </CardDescription>
          </div>
          <CourseDialog onSave={handleSave} personnelList={personnelList} courseTypeList={courseTypeList}>
            <Button>
              <PlusCircle className="mr-2" />
              Add Course
            </Button>
          </CourseDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course Name</TableHead>
                <TableHead>Course Type</TableHead>
                <TableHead>Program Manager</TableHead>
                <TableHead>Students</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courseList.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">No courses found.</TableCell>
                </TableRow>
              ) : (
                courseList.map((course) => (
                    <TableRow key={course.id}>
                    <TableCell className="font-medium">{course.name}</TableCell>
                    <TableCell>{getCourseTypeName(course.courseTypeId)}</TableCell>
                    <TableCell>
                        {getPersonnelName(course.programManagerId, personnelList)}
                    </TableCell>
                    <TableCell>
                        <ViewStudentsDialog course={course} students={students} enrollments={enrollmentList}>
                            <Button variant="outline" size="sm">
                                <Users className="mr-2 h-4 w-4" />
                                View {course.enrollmentIds?.length || 0}
                            </Button>
                        </ViewStudentsDialog>
                    </TableCell>
                    <TableCell className="text-right">
                        <CourseDialog course={course} onSave={handleSave} personnelList={personnelList} courseTypeList={courseTypeList}>
                        <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                        </Button>
                        </CourseDialog>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(course.id)}>
                        <Trash2 className="h-4 w-4" />
                        </Button>
                    </TableCell>
                    </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </MainLayout>
  );
}

    
