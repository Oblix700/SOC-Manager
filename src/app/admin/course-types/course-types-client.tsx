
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
import { Textarea } from '@/components/ui/textarea';
import { addCourseType, updateCourseType, deleteCourseType, batchUpdateCourseTypeOrder } from '@/lib/firebase/course-types';
import type { CourseType } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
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
            onSave({ ...data, id: courseType.id, order: courseType.order });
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

export function CourseTypesClient({ initialCourseTypes }: { initialCourseTypes: CourseType[] }) {
  const [courseTypeList, setCourseTypeList] = React.useState<CourseType[]>(initialCourseTypes);
  const { toast } = useToast();

  const reorderItems = async (list: CourseType[]) => {
      const itemsToUpdate = list.map((item, index) => ({ id: item.id, order: index }));
      try {
          await batchUpdateCourseTypeOrder(itemsToUpdate);
          toast({ title: "Success", description: "Order saved." });
      } catch (error) {
          console.error("Failed to reorder course types:", error);
          toast({ variant: "destructive", title: "Error", description: "Failed to save new order." });
          // Optionally revert optimistic UI update
          setCourseTypeList(initialCourseTypes);
      }
  }

  const handleSave = (savedCourseType: CourseType) => {
    setCourseTypeList(currentList => {
      const isEditing = currentList.some(c => c.id === savedCourseType.id);
      let newList;
      if (isEditing) {
        newList = currentList.map(c => (c.id === savedCourseType.id ? savedCourseType : c));
      } else {
        newList = [...currentList, savedCourseType];
      }
      newList.sort((a, b) => a.order - b.order);
      return newList;
    });
  }

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this course type?')) {
      try {
        await deleteCourseType(id);
        const updatedList = courseTypeList.filter(c => c.id !== id);
        setCourseTypeList(updatedList);
        await reorderItems(updatedList);
        toast({ title: "Success", description: "Course type deleted successfully." });
      } catch (error) {
        console.error("Failed to delete course type:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to delete course type." });
      }
    }
  }

  const handleMove = (index: number, direction: 'up' | 'down') => {
      const newCourseTypeList = [...courseTypeList];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= newCourseTypeList.length) {
          return;
      }
      
      [newCourseTypeList[index], newCourseTypeList[targetIndex]] = [newCourseTypeList[targetIndex], newCourseTypeList[index]];

      setCourseTypeList(newCourseTypeList);
      reorderItems(newCourseTypeList);
  };

  return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Course Type Management</CardTitle>
            <CardDescription>
              Define the different types of courses offered. Use the arrows to change the display order.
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
                <TableHead className="w-[120px]">Order</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courseTypeList.map((courseType, index) => (
                <TableRow key={courseType.id}>
                  <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleMove(index, 'up')} disabled={index === 0}>
                            <ArrowUp className="h-4 w-4" />
                        </Button>
                         <Button variant="ghost" size="icon" onClick={() => handleMove(index, 'down')} disabled={index === courseTypeList.length - 1}>
                            <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                  </TableCell>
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
  );
}
