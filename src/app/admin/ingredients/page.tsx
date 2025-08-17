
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
import { allIngredients } from '@/lib/data';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import type { IngredientAdmin, IngredientCategory } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2, Search } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const ingredientSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Ingredient name is required.'),
  categoryId: z.string().min(1, 'Category is required.'),
});

type IngredientFormValues = z.infer<typeof ingredientSchema>;

function IngredientDialog({
  ingredient,
  onSave,
  children,
  categoryList,
}: {
  ingredient?: IngredientAdmin;
  onSave: (data: IngredientAdmin) => void;
  children: React.ReactNode;
  categoryList: IngredientCategory[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  const form = useForm<IngredientFormValues>({
    resolver: zodResolver(ingredientSchema),
    defaultValues: ingredient || {
      name: '',
      categoryId: '',
    },
  });

  const onSubmit = (data: IngredientFormValues) => {
    const id = ingredient?.id || `new-${Date.now()}`;
    onSave({ ...data, id, packSizes: ingredient?.packSizes || [] });
    setIsOpen(false);
    form.reset();
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(ingredient || {
        name: '',
        categoryId: '',
      });
    }
  }, [isOpen, ingredient, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{ingredient ? 'Edit' : 'Add'} Ingredient</DialogTitle>
          <DialogDescription>
            {ingredient ? 'Update the details of the ingredient.' : 'Add a new ingredient to the list.'}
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
                    <Input {...field} placeholder="e.g. Flour" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categoryList.map((category) => (
                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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


export default function IngredientsPage() {
  const [ingredientList, setIngredientList] = React.useState<IngredientAdmin[]>(allIngredients);
  const [categoryList, setCategoryList] = React.useState<IngredientCategory[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [categoryFilter, setCategoryFilter] = React.useState('all');
  const { toast } = useToast();
  
  React.useEffect(() => {
    async function fetchCategories() {
      try {
        setIsLoading(true);
        const categories = await getIngredientCategories();
        setCategoryList(categories);
      } catch (error) {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch ingredient categories.' });
      } finally {
        setIsLoading(false);
      }
    }
    fetchCategories();
  }, [toast]);

  const handleSave = (ingredient: IngredientAdmin) => {
    setIngredientList(prevList => {
      const isEditing = prevList.some(i => i.id === ingredient.id);
      if (isEditing) {
        toast({ title: "Success", description: `Ingredient "${ingredient.name}" updated.` });
        return prevList.map(i => i.id === ingredient.id ? ingredient : i);
      }
      toast({ title: "Success", description: `Ingredient "${ingredient.name}" added.` });
      return [...prevList, ingredient];
    });
  };

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this ingredient?')) {
      const ingredientToDelete = ingredientList.find(i => i.id === id);
      setIngredientList(prevList => prevList.filter(i => i.id !== id));
      if (ingredientToDelete) {
        toast({ title: "Success", description: `Ingredient "${ingredientToDelete.name}" deleted.` });
      }
    }
  };

  const handleCategoryChange = (ingredientId: string, newCategoryId: string) => {
    setIngredientList(prevList => 
      prevList.map(ingredient => 
        ingredient.id === ingredientId 
          ? { ...ingredient, categoryId: newCategoryId } 
          : ingredient
      )
    );
  };
  
  const filteredIngredients = React.useMemo(() => {
    return ingredientList
      .filter(ingredient => 
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(ingredient => 
        categoryFilter === 'all' || ingredient.categoryId === categoryFilter
      );
  }, [ingredientList, searchTerm, categoryFilter]);
  
  if (isLoading) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Ingredient Master</CardTitle>
              <CardDescription>
                Manage all ingredients and their categories.
              </CardDescription>
            </div>
            <IngredientDialog onSave={handleSave} categoryList={categoryList}>
              <Button>
                <PlusCircle className="mr-2" />
                Add Ingredient
              </Button>
            </IngredientDialog>
          </div>
          <div className="mt-4 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by ingredient name..."
                className="pl-8 sm:w-full"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="sm:w-[280px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categoryList.map((category) => (
                  <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ingredient Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredIngredients.map((ingredient) => (
                <TableRow key={ingredient.id}>
                  <TableCell className="font-medium">{ingredient.name}</TableCell>
                  <TableCell>
                    <Select 
                      value={ingredient.categoryId} 
                      onValueChange={(newCategoryId) => handleCategoryChange(ingredient.id, newCategoryId)}
                    >
                      <SelectTrigger className="w-full md:w-[280px]">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categoryList.map((category) => (
                          <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <IngredientDialog ingredient={ingredient} onSave={handleSave} categoryList={categoryList}>
                       <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </IngredientDialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(ingredient.id)}>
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
