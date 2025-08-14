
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
import { Textarea } from '@/components/ui/textarea';
import { getCourseTypes, addCourseType, updateCourseType, deleteCourseType } from '@/lib/firebase/course-types';
import type { CourseType } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const courseTypeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Course type name is required.'),
  description: z.string().min(1, 'Description is required.'),
});

type CourseTypeFormValues = z.infer<typeof courseTypeSchema>;

function CourseTypeDialog({
  courseType,
  onSave,
  children,
}: {
  courseType?: CourseType;
  onSave: (data: CourseType) => void;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<CourseTypeFormValues>({
    resolver: zodResolver(courseTypeSchema),
    defaultValues: courseType || {
      name: '',
      description: '',
    },
  });

  const onSubmit = async (data: CourseTypeFormValues) => {
    try {
        if (courseType?.id) {
            await updateCourseType(courseType.id, data);
            onSave({ ...data, id: courseType.id });
            toast({ title: "Success", description: "Course type updated successfully." });
        } else {
            const newCourseType = await addCourseType(data);
            onSave(newCourseType);
            toast({ title: "Success", description: "Course type added successfully." });
        }
        setIsOpen(false);
        form.reset();
    } catch (error) {
        console.error("Failed to save course type:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save course type." });
    }
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(courseType || { name: '', description: '' });
    }
  }, [isOpen, courseType, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{courseType ? 'Edit' : 'Add'} Course Type</DialogTitle>
          <DialogDescription>
            {courseType ? 'Update the details of the course type.' : 'Add a new course type.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g. Full-Time Diploma" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} placeholder="Describe the course type..." />
                  </FormControl>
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


export default function CourseTypesPage() {
  const [courseTypeList, setCourseTypeList] = React.useState<CourseType[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  const fetchCourseTypes = React.useCallback(async () => {
    try {
      setIsLoading(true);
      const courseTypes = await getCourseTypes();
      setCourseTypeList(courseTypes);
    } catch (error) {
      console.error("Failed to fetch course types:", error);
      toast({ variant: "destructive", title: "Error", description: "Could not fetch course types." });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    fetchCourseTypes();
  }, [fetchCourseTypes]);

  const handleSave = (savedCourseType: CourseType) => {
    const isEditing = courseTypeList.some(c => c.id === savedCourseType.id);
    if (isEditing) {
      setCourseTypeList(courseTypeList.map(c => (c.id === savedCourseType.id ? savedCourseType : c)));
    } else {
      setCourseTypeList([...courseTypeList, savedCourseType].sort((a, b) => a.name.localeCompare(b.name)));
    }
  }

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this course type?')) {
      try {
        await deleteCourseType(id);
        setCourseTypeList(courseTypeList.filter(c => c.id !== id));
        toast({ title: "Success", description: "Course type deleted successfully." });
      } catch (error) {
        console.error("Failed to delete course type:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to delete course type." });
      }
    }
  }

  if (isLoading) {
    return <MainLayout><div>Loading course types...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Course Type Management</CardTitle>
            <CardDescription>
              Define the different types of courses offered.
            </CardDescription>
          </div>
          <CourseTypeDialog onSave={handleSave}>
            <Button>
              <PlusCircle className="mr-2" />
              Add Course Type
            </Button>
          </CourseTypeDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courseTypeList.map((courseType) => (
                <TableRow key={courseType.id}>
                  <TableCell className="font-medium">{courseType.name}</TableCell>
                  <TableCell>{courseType.description}</TableCell>
                  <TableCell className="text-right">
                    <CourseTypeDialog courseType={courseType} onSave={handleSave}>
                       <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </CourseTypeDialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(courseType.id)}>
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
