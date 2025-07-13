
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { allIngredients, allRecipeCategories, allRecipes, allUOMs, allCourses } from '@/lib/data';
import type { Recipe, RecipeIngredient } from '@/lib/types';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Trash2, MoreVertical, Check } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Checkbox } from '@/components/ui/checkbox';


const recipeIngredientSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['ingredient', 'recipe']),
  quantity: z.coerce.number().min(0.01),
  uom: z.string().min(1),
});

const recipeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Recipe name is required.'),
  description: z.string().min(1, 'Description is required.'),
  categoryId: z.string().min(1, 'Category is required.'),
  ingredients: z.array(recipeIngredientSchema).min(1, 'At least one ingredient is required.'),
  courseIds: z.array(z.string()).optional(),
});

type RecipeFormValues = z.infer<typeof recipeSchema>;

const getIngredientName = (id: string, type: 'ingredient' | 'recipe') => {
  if (type === 'ingredient') {
    return allIngredients.find(i => i.id === id)?.name || 'Unknown Ingredient';
  }
  return allRecipes.find(r => r.id === id)?.name || 'Unknown Recipe';
}

function RecipeDialog({
  recipe,
  onSave,
  children,
}: {
  recipe?: Recipe;
  onSave: (data: Recipe) => void;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeSchema),
    defaultValues: recipe ? {...recipe, categoryId: recipe.category.id, courseIds: recipe.courseIds || []} : {
      name: '',
      description: '',
      categoryId: '',
      ingredients: [],
      courseIds: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "ingredients",
  });

  const onSubmit = (data: RecipeFormValues) => {
    const id = recipe?.id || `new-${Date.now()}`;
    const category = allRecipeCategories.find(c => c.id === data.categoryId)!;
    onSave({ ...data, id, category, courseIds: data.courseIds || [] });
    setIsOpen(false);
    form.reset();
  };

  React.useEffect(() => {
    if (isOpen) {
      form.reset(recipe ? {...recipe, categoryId: recipe.category.id, courseIds: recipe.courseIds || []} : {
        name: '',
        description: '',
        categoryId: '',
        ingredients: [],
        courseIds: [],
      });
    }
  }, [isOpen, recipe, form]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{recipe ? 'Edit' : 'Add'} Recipe</DialogTitle>
          <DialogDescription>
            {recipe ? 'Update the details of the recipe.' : 'Add a new recipe to the collection.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Recipe Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="categoryId" render={({ field }) => (
                <FormItem><FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                    <SelectContent>{allRecipeCategories.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                  </Select><FormMessage />
                </FormItem>
              )} />
            </div>
             <FormField
              control={form.control}
              name="courseIds"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Courses</FormLabel>
                   <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <div className="flex gap-1 flex-wrap">
                            {field.value?.length === 0 && 'Select courses'}
                             {field.value && field.value.length > 0 && field.value.slice(0, 3).map((id) => (
                              <Badge key={id} variant="secondary">{allCourses.find(c => c.id === id)?.name || '?'}</Badge>
                            ))}
                            {field.value && field.value.length > 3 && <Badge variant="outline">+{field.value.length - 3}</Badge>}
                          </div>
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                      <Command>
                        <CommandInput placeholder="Search courses..." />
                        <CommandList>
                          <CommandEmpty>No results found.</CommandEmpty>
                          <CommandGroup>
                            {allCourses.map((course) => (
                              <CommandItem
                                key={course.id}
                                onSelect={() => {
                                  const currentIds = field.value || [];
                                  const newValue = currentIds.includes(course.id)
                                    ? currentIds.filter((id) => id !== course.id)
                                    : [...currentIds, course.id];
                                  field.onChange(newValue);
                                }}
                              >
                                <Checkbox
                                  checked={field.value?.includes(course.id) || false}
                                  className="mr-2"
                                />
                                <span>{course.name}</span>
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
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            
            <Card><CardHeader><CardTitle>Ingredients</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-10 gap-2 items-start">
                        <FormField control={form.control} name={`ingredients.${index}.type`} render={({ field }) => (
                            <FormItem className="col-span-2"><FormLabel>Type</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                    <SelectContent><SelectItem value="ingredient">Ingredient</SelectItem><SelectItem value="recipe">Recipe</SelectItem></SelectContent>
                                </Select>
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name={`ingredients.${index}.id`} render={({ field: itemField }) => (
                            <FormItem className="col-span-3"><FormLabel>Name</FormLabel>
                                <Select onValueChange={itemField.onChange} defaultValue={itemField.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select..."/></SelectTrigger></FormControl>
                                    <SelectContent>
                                        {form.watch(`ingredients.${index}.type`) === 'ingredient' ? 
                                            allIngredients.map(i => <SelectItem key={i.id} value={i.id}>{i.name}</SelectItem>) :
                                            allRecipes.map(r => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)
                                        }
                                    </SelectContent>
                                </Select>
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name={`ingredients.${index}.quantity`} render={({ field }) => (
                            <FormItem className="col-span-2"><FormLabel>Quantity</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl></FormItem>
                        )}/>
                        <FormField control={form.control} name={`ingredients.${index}.uom`} render={({ field }) => (
                            <FormItem className="col-span-2"><FormLabel>UOM</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                    <SelectContent>{allUOMs.map(u => <SelectItem key={u.id} value={u.abbreviation}>{u.abbreviation}</SelectItem>)}</SelectContent>
                                </Select>
                            </FormItem>
                        )}/>
                        <Button type="button" variant="ghost" size="icon" className="mt-8" onClick={() => remove(index)}><Trash2 className="h-4 w-4"/></Button>
                    </div>
                  ))}
                </div>
                 <FormMessage>{form.formState.errors.ingredients?.message}</FormMessage>
              </CardContent>
              <CardFooter>
                  <Button type="button" variant="outline" size="sm" onClick={() => append({ id: '', type: 'ingredient', quantity: 1, uom: 'pcs' })}>
                      <PlusCircle className="mr-2 h-4 w-4"/> Add Ingredient
                  </Button>
              </CardFooter>
            </Card>

            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function CourseMultiSelect({
  recipeId,
  selectedIds,
  onUpdate,
}: {
  recipeId: string;
  selectedIds: string[];
  onUpdate: (recipeId: string, courseIds: string[]) => void;
}) {
  const handleSelect = (courseId: string) => {
    const newIds = selectedIds.includes(courseId)
      ? selectedIds.filter((id) => id !== courseId)
      : [...selectedIds, courseId];
    onUpdate(recipeId, newIds);
  };
  
  const getCourseName = (id: string) => allCourses.find(c => c.id === id)?.name || 'Unknown';
  
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="w-[200px] justify-start text-left font-normal">
          <div className="flex gap-1 flex-wrap items-center">
            {selectedIds.length > 0 ? (
               selectedIds.map(id => <Badge key={id} variant="secondary">{getCourseName(id)}</Badge>)
            ) : (
              "Assign courses"
            )}
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search courses..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {allCourses.map((course) => (
                <CommandItem
                  key={course.id}
                  onSelect={() => handleSelect(course.id)}
                >
                  <Checkbox
                    checked={selectedIds.includes(course.id)}
                    className="mr-2"
                  />
                  <span>{course.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default function RecipesPage() {
  const [recipeList, setRecipeList] = React.useState<Recipe[]>(allRecipes);

  const handleSave = (recipe: Recipe) => {
    setRecipeList(prevList => {
      const isEditing = prevList.some(r => r.id === recipe.id);
      if (isEditing) {
        return prevList.map(r => r.id === recipe.id ? recipe : r);
      }
      return [...prevList, recipe];
    });
  };
  
  const handleCourseChange = (recipeId: string, newCourseIds: string[]) => {
    setRecipeList(prevList => 
      prevList.map(recipe => 
        recipe.id === recipeId
          ? { ...recipe, courseIds: newCourseIds } 
          : recipe
      )
    );
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      setRecipeList(prevList => prevList.filter(r => r.id !== id));
    }
  };

  const groupedRecipes = React.useMemo(() => {
    return recipeList.reduce((acc, recipe) => {
      const categoryName = recipe.category.name;
      if (!acc[categoryName]) {
        acc[categoryName] = [];
      }
      acc[categoryName].push(recipe);
      return acc;
    }, {} as Record<string, Recipe[]>);
  }, [recipeList]);

  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recipe Management</CardTitle>
              <CardDescription>
                Browse, create, and manage all your recipes.
              </CardDescription>
            </div>
            <RecipeDialog onSave={handleSave}>
              <Button>
                <PlusCircle className="mr-2" />
                Add Recipe
              </Button>
            </RecipeDialog>
          </CardHeader>
        </Card>

        <div className="space-y-8">
          {Object.entries(groupedRecipes).sort(([catA], [catB]) => catA.localeCompare(catB)).map(([categoryName, recipes]) => (
            <Card key={categoryName}>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{categoryName}</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Courses</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recipes.map(recipe => (
                      <TableRow key={recipe.id}>
                        <TableCell className="font-medium">
                          <Link href={`/recipes/${recipe.id}`} className="hover:underline">
                            {recipe.name}
                          </Link>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm line-clamp-2">
                          {recipe.description}
                        </TableCell>
                        <TableCell>
                          <CourseMultiSelect 
                            recipeId={recipe.id}
                            selectedIds={recipe.courseIds}
                            onUpdate={handleCourseChange}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                                <span className="sr-only">More actions</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem asChild>
                                <Link href={`/recipes/${recipe.id}`}>View Details</Link>
                              </DropdownMenuItem>
                              <RecipeDialog recipe={recipe} onSave={handleSave}>
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                  Edit Recipe
                                </DropdownMenuItem>
                              </RecipeDialog>
                              <DropdownMenuItem onClick={() => handleDelete(recipe.id)} className="text-destructive">
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
