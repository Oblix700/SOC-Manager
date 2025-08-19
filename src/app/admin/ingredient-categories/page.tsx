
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
import { getIngredientCategories, addIngredientCategory, updateIngredientCategory, deleteIngredientCategory } from '@/lib/firebase/ingredient-categories';
import type { IngredientCategory } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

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
  category?: IngredientCategory;
  onSave: (data: IngredientCategory) => void;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: category || {
      name: '',
    },
  });

  const onSubmit = async (data: CategoryFormValues) => {
    try {
        if (category?.id) {
            await updateIngredientCategory(category.id, data);
            onSave({ ...data, id: category.id });
            toast({ title: "Success", description: "Category updated successfully." });
        } else {
            const newCategory = await addIngredientCategory(data);
            onSave(newCategory);
            toast({ title: "Success", description: "Category added successfully." });
        }
        setIsOpen(false);
        form.reset();
    } catch (error) {
        console.error("Failed to save category:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save category." });
    }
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
          <DialogTitle>{category ? 'Edit' : 'Add'} Ingredient Category</DialogTitle>
          <DialogDescription>
            {category ? 'Update the details of the category.' : 'Add a new ingredient category.'}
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
                    <Input {...field} placeholder="e.g. Produce" />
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


export default function IngredientCategoriesPage() {
  const [categoryList, setCategoryList] = React.useState<IngredientCategory[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        const categories = await getIngredientCategories();
        setCategoryList(categories);
      } catch (error) {
        console.error("Failed to fetch ingredient categories:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not fetch ingredient categories." });
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, [toast]);


  const handleSave = (savedCategory: IngredientCategory) => {
    const isEditing = categoryList.some(c => c.id === savedCategory.id);
    if (isEditing) {
      setCategoryList(categoryList.map(c => (c.id === savedCategory.id ? savedCategory : c)));
    } else {
      setCategoryList([...categoryList, savedCategory].sort((a, b) => a.name.localeCompare(b.name)));
    }
  }

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this category?')) {
      try {
        await deleteIngredientCategory(id);
        setCategoryList(categoryList.filter(c => c.id !== id));
        toast({ title: "Success", description: "Category deleted successfully." });
      } catch (error) {
        console.error("Failed to delete category:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to delete category." });
      }
    }
  }

  if (isLoading) {
    return <MainLayout><div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Ingredient Category Management</CardTitle>
            <CardDescription>
              Add, edit, or delete ingredient categories.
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
