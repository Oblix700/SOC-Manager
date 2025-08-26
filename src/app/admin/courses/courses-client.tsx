
"use client";

import * as React from 'react';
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
import { addCourse, updateCourse, deleteCourse } from '@/lib/firebase/courses';
import { getEnrollments } from '@/lib/firebase/personnel';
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

  const getPersonnelName = (id: string, list: Personnel[]) => {
    const person = list.find(p => p.id === id);
    return person ? `${person.rank} ${person.initials} ${person.surname}` : 'Unknown';
  };

  const onSubmit = async (data: CourseFormValues) => {
    try {
        const courseData = { ...data, enrollmentIds: course?.enrollmentIds || [], assessmentIds: course?.assessmentIds || [] };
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

function ViewStudentsDialog({ course, students, children }: { course: Course, students: Personnel[], children: React.ReactNode }) {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(false);
    const [enrollments, setEnrollments] = React.useState<Enrollment[]>([]);
    
    React.useEffect(() => {
        if (isOpen) {
            const fetchEnrollments = async () => {
                setIsLoading(true);
                const allEnrollments = await getEnrollments();
                const courseEnrollments = allEnrollments.filter(e => e.courseId === course.id);
                setEnrollments(courseEnrollments);
                setIsLoading(false);
            };
            fetchEnrollments();
        }
    }, [isOpen, course.id]);

    const courseStudents = enrollments.map(e => {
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
            <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                    <DialogTitle>Student Enrollment for {course.name}</DialogTitle>
                     <DialogDescription>
                        A list of all students enrolled in this course and their results.
                    </DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto">
                    {isLoading ? (
                        <div className="flex justify-center items-center h-24">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Course #</TableHead>
                                    <TableHead>Student Name</TableHead>
                                    <TableHead>Assessment</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead className="text-right">Score</TableHead>
                                    <TableHead className="text-right">Out Of</TableHead>
                                    <TableHead className="text-right">Result %</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {courseStudents.length > 0 ? (
                                    courseStudents.flatMap(student => 
                                        student.results?.length > 0 ? (
                                            student.results.map((result, index) => (
                                                <TableRow key={`${student.id}-${result.assessmentId}-${index}`}>
                                                    {index === 0 && <TableCell rowSpan={student.results.length} className="font-medium align-top">{student.studentCourseNumber}</TableCell>}
                                                    {index === 0 && <TableCell rowSpan={student.results.length} className="font-medium align-top">{student.name}</TableCell>}
                                                    <TableCell>{result.assessmentName}</TableCell>
                                                    <TableCell><Badge variant="outline">{result.assessmentType}</Badge></TableCell>
                                                    <TableCell className="text-right">{result.score}</TableCell>
                                                    <TableCell className="text-right">{result.maxScore}</TableCell>
                                                    <TableCell className="text-right font-semibold">{result.percentage.toFixed(0)}%</TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow key={student.id}>
                                                <TableCell className="font-medium">{student.studentCourseNumber}</TableCell>
                                                <TableCell className="font-medium">{student.name}</TableCell>
                                                <TableCell colSpan={5} className="text-center text-muted-foreground">No results recorded</TableCell>
                                            </TableRow>
                                        )
                                    )
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center h-24">No students enrolled in this course.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    )}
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

interface CoursesClientProps {
  initialCourses: Course[];
  initialPersonnel: Personnel[];
  initialCourseTypes: CourseType[];
}

export function CoursesClient({ initialCourses, initialPersonnel, initialCourseTypes }: CoursesClientProps) {
  const { toast } = useToast();
  const [courseList, setCourseList] = React.useState<Course[]>(initialCourses);
  
  const personnelMap = React.useMemo(() => 
    new Map(initialPersonnel.map(p => [p.id, p])), 
  [initialPersonnel]);

  const courseTypeMap = React.useMemo(() =>
    new Map(initialCourseTypes.map(ct => [ct.id, ct.name])),
  [initialCourseTypes]);

  const getPersonnelName = (id: string) => {
    const person = personnelMap.get(id);
    return person ? `${person.rank} ${person.initials} ${person.surname}` : 'Unknown';
  };
  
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
  
  const students = initialPersonnel.filter(p => p.role === 'Student');

  return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Course Management</CardTitle>
            <CardDescription>
              Manage courses and assign personnel.
            </CardDescription>
          </div>
          <CourseDialog onSave={handleSave} personnelList={initialPersonnel} courseTypeList={initialCourseTypes}>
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
                    <TableCell>{courseTypeMap.get(course.courseTypeId) || 'Unknown Type'}</TableCell>
                    <TableCell>
                        {getPersonnelName(course.programManagerId)}
                    </TableCell>
                    <TableCell>
                        <ViewStudentsDialog course={course} students={students}>
                            <Button variant="outline" size="sm">
                                <Users className="mr-2 h-4 w-4" />
                                View {course.enrollmentIds?.length || 0}
                            </Button>
                        </ViewStudentsDialog>
                    </TableCell>
                    <TableCell className="text-right">
                        <CourseDialog course={course} onSave={handleSave} personnelList={initialPersonnel} courseTypeList={initialCourseTypes}>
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
  );
}
