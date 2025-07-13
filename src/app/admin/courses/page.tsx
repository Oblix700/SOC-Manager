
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
import { allCourses, allPersonnel } from '@/lib/data';
import type { Course, Personnel } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';


const courseSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Course name is required.'),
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
}: {
  course?: Course;
  onSave: (data: Course) => void;
  children: React.ReactNode;
  personnelList: Personnel[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  const programManagers = personnelList.filter(p => p.role === 'Program Manager');
  const facilitators = personnelList.filter(p => p.role === 'Facilitator');

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: course || {
      name: '',
      programManagerId: '',
      facilitatorIds: [],
    },
  });

  const onSubmit = (data: CourseFormValues) => {
    const id = course?.id || `new-${Date.now()}`;
    onSave({ ...data, id });
    setIsOpen(false);
    form.reset();
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(course || {
        name: '',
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

function FacilitatorMultiSelect({
  courseId,
  selectedIds,
  onUpdate,
  personnelList,
  facilitators,
}: {
  courseId: string;
  selectedIds: string[];
  onUpdate: (courseId: string, facilitatorIds: string[]) => void;
  personnelList: Personnel[];
  facilitators: Personnel[];
}) {
  const handleSelect = (facilitatorId: string) => {
    const newIds = selectedIds.includes(facilitatorId)
      ? selectedIds.filter((id) => id !== facilitatorId)
      : [...selectedIds, facilitatorId];
    onUpdate(courseId, newIds);
  };
  
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="w-[200px] justify-start text-left font-normal">
          <div className="flex gap-1 flex-wrap items-center">
            {selectedIds.length > 0 ? (
               selectedIds.map(id => getPersonnelName(id, personnelList)).join(', ')
            ) : (
              "Select facilitators"
            )}
          </div>
        </Button>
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
                  onSelect={() => handleSelect(facilitator.id)}
                >
                  <Checkbox
                    checked={selectedIds.includes(facilitator.id)}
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
  );
}


export default function CoursesPage() {
  const [courseList, setCourseList] = React.useState<Course[]>([]);
  const [personnelList, setPersonnelList] = React.useState<Personnel[]>([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedCourses = localStorage.getItem('courses');
      if (storedCourses) {
        setCourseList(JSON.parse(storedCourses));
      } else {
        setCourseList(allCourses);
      }
      const storedPersonnel = localStorage.getItem('personnel');
      if (storedPersonnel) {
        setPersonnelList(JSON.parse(storedPersonnel));
      } else {
        setPersonnelList(allPersonnel);
      }
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      setCourseList(allCourses);
      setPersonnelList(allPersonnel);
    }
    setIsLoaded(true);
  }, []);

  React.useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('courses', JSON.stringify(courseList));
    }
  }, [courseList, isLoaded]);

  const handleSave = (course: Course) => {
    setCourseList(prevList => {
      const isEditing = prevList.some(c => c.id === course.id);
      if (isEditing) {
        return prevList.map(c => c.id === course.id ? course : c);
      } else {
        return [...prevList, course];
      }
    });
  }

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this course?')) {
      setCourseList(prevList => prevList.filter(c => c.id !== id));
    }
  }

  const handleProgramManagerChange = (courseId: string, newManagerId: string) => {
    setCourseList(prevList => 
      prevList.map(course => 
        course.id === courseId 
          ? { ...course, programManagerId: newManagerId } 
          : course
      )
    );
  };
  
  const handleFacilitatorChange = (courseId: string, newFacilitatorIds: string[]) => {
    setCourseList(prevList => 
      prevList.map(course => 
        course.id === courseId 
          ? { ...course, facilitatorIds: newFacilitatorIds } 
          : course
      )
    );
  };
  
  const programManagers = personnelList.filter(p => p.role === 'Program Manager');
  const facilitators = personnelList.filter(p => p.role === 'Facilitator');

  if (!isLoaded) {
    return <MainLayout><div>Loading...</div></MainLayout>;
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
          <CourseDialog onSave={handleSave} personnelList={personnelList}>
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
                <TableHead>Program Manager</TableHead>
                <TableHead>Facilitators</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courseList.map((course) => (
                <TableRow key={course.id}>
                  <TableCell className="font-medium">{course.name}</TableCell>
                  <TableCell>
                     <Select 
                      value={course.programManagerId} 
                      onValueChange={(newManagerId) => handleProgramManagerChange(course.id, newManagerId)}
                    >
                      <SelectTrigger className="w-[200px]">
                        <SelectValue placeholder="Select a manager" />
                      </SelectTrigger>
                      <SelectContent>
                        {programManagers.map((manager) => (
                          <SelectItem key={manager.id} value={manager.id}>
                            {`${manager.rank} ${manager.initials} ${manager.surname}`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <FacilitatorMultiSelect 
                      courseId={course.id}
                      selectedIds={course.facilitatorIds}
                      onUpdate={handleFacilitatorChange}
                      personnelList={personnelList}
                      facilitators={facilitators}
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <CourseDialog course={course} onSave={handleSave} personnelList={personnelList}>
                       <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </CourseDialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(course.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </MainLayout>
  );
}
