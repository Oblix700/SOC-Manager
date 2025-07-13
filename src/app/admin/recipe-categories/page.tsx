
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
import { allRecipeCategories } from '@/lib/data';
import type { RecipeCategory } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

const categorySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Category name is required.'),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

function CategoryDialog({
  category,
  onSave,
  children,
}: {
  category?: RecipeCategory;
  onSave: (data: RecipeCategory) => void;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: category || {
      name: '',
    },
  });

  const onSubmit = (data: CategoryFormValues) => {
    const id = category?.id || `new-${Date.now()}`;
    onSave({ ...data, id });
    setIsOpen(false);
    form.reset();
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(category || { name: '' });
    }
  }, [isOpen, category, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{category ? 'Edit' : 'Add'} Recipe Category</DialogTitle>
          <DialogDescription>
            {category ? 'Update the details of the category.' : 'Add a new recipe category.'}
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
                    <Input {...field} placeholder="e.g. Main Course" />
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


export default function RecipeCategoriesPage() {
  const [categoryList, setCategoryList] = React.useState<RecipeCategory[]>([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedCategories = localStorage.getItem('recipeCategories');
      if (storedCategories) {
        setCategoryList(JSON.parse(storedCategories));
      } else {
        setCategoryList(allRecipeCategories);
      }
    } catch (error) {
      console.error("Failed to parse recipe categories from localStorage", error);
      setCategoryList(allRecipeCategories);
    }
    setIsLoaded(true);
  }, []);

  React.useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('recipeCategories', JSON.stringify(categoryList));
    }
  }, [categoryList, isLoaded]);

  const handleSave = (category: RecipeCategory) => {
    setCategoryList(prevList => {
      const isEditing = prevList.some(c => c.id === category.id);
      if (isEditing) {
        return prevList.map(c => c.id === category.id ? category : c);
      } else {
        return [...prevList, category];
      }
    });
  }

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this category?')) {
      setCategoryList(prevList => prevList.filter(c => c.id !== id));
    }
  }

  if (!isLoaded) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recipe Category Management</CardTitle>
            <CardDescription>
              Add, edit, or delete recipe categories.
            </CardDescription>
          </div>
          <CategoryDialog onSave={handleSave}>
            <Button>
              <PlusCircle className="mr-2" />
              Add Category
            </Button>
          </CategoryDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categoryList.map((category) => (
                <TableRow key={category.id}>
                  <TableCell className="font-medium">{category.name}</TableCell>
                  <TableCell className="text-right">
                    <CategoryDialog category={category} onSave={handleSave}>
                       <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </CategoryDialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(category.id)}>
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
