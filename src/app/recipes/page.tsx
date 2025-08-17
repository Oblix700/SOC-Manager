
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
import { allIngredients as defaultIngredients, allRecipes as defaultRecipes, allCourses as defaultCourses } from '@/lib/data';
import { getUoms } from '@/lib/firebase/uoms';
import { getRecipeCategories } from '@/lib/firebase/recipe-categories';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import type { Recipe, IngredientAdmin, Course, RecipeCategory, UnitOfMeasure, IngredientCategory } from '@/lib/types';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Trash2, MoreVertical, ChevronsUpDown, Loader2, School } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { categorizeRecipe } from '@/ai/flows/categorize-recipe-flow';
import { useToast } from '@/hooks/use-toast';

const packSizeSchema = z.object({
  size: z.coerce.number().min(0.01, "Size must be greater than 0"),
  uom: z.string().min(1, "UOM is required"),
  remarks: z.string().optional(),
});

const newIngredientSchema = z.object({
  name: z.string().min(1, 'Ingredient name is required.'),
  categoryId: z.string().min(1, 'Category is required.'),
  packSizes: z.array(packSizeSchema).min(1, "At least one packaging size is required."),
});
type NewIngredientFormValues = z.infer<typeof newIngredientSchema>;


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

const getIngredientName = (id: string, type: 'ingredient' | 'recipe', ingredients: IngredientAdmin[], recipes: Recipe[]) => {
  if (type === 'ingredient') {
    return ingredients.find(i => i.id === id)?.name || 'Unknown Ingredient';
  }
  return recipes.find(r => r.id === id)?.name || 'Unknown Recipe';
}

function AddIngredientDialog({ open, onOpenChange, onSave, ingredientName, uomList, ingredientCategoryList }: { open: boolean, onOpenChange: (open: boolean) => void, onSave: (newIngredient: IngredientAdmin) => void, ingredientName: string, uomList: UnitOfMeasure[], ingredientCategoryList: IngredientCategory[] }) {
  const form = useForm<NewIngredientFormValues>({
    resolver: zodResolver(newIngredientSchema),
    defaultValues: {
      name: ingredientName,
      categoryId: '',
      packSizes: [{ size: 1, uom: 'each', remarks: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "packSizes",
  });
  
  React.useEffect(() => {
    form.setValue('name', ingredientName);
  }, [ingredientName, form]);

  const onSubmit = (data: NewIngredientFormValues) => {
    const newIngredient = {
      id: `new-ing-${Date.now()}`,
      ...data,
    };
    onSave(newIngredient);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Ingredient</DialogTitle>
          <DialogDescription>
            The ingredient "{ingredientName}" was not found. Add it to the master list.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem><FormLabel>Ingredient Name</FormLabel><FormControl><Input {...field} disabled /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField control={form.control} name="categoryId" render={({ field }) => (
              <FormItem><FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                  <SelectContent>{ingredientCategoryList.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                </Select><FormMessage />
              </FormItem>
            )} />
            
            <Card>
              <CardHeader><CardTitle>Packaging Sizes</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                 {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-12 gap-2 items-end">
                        <FormField control={form.control} name={`packSizes.${index}.size`} render={({ field }) => (
                            <FormItem className="col-span-3"><FormLabel>Size</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name={`packSizes.${index}.uom`} render={({ field }) => (
                            <FormItem className="col-span-3"><FormLabel>UOM</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                    <SelectContent>{uomList.map(u => <SelectItem key={u.id} value={u.abbreviation as string}>{u.name} ({u.abbreviation})</SelectItem>)}</SelectContent>
                                </Select>
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name={`packSizes.${index}.remarks`} render={({ field }) => (
                            <FormItem className="col-span-5"><FormLabel>Remarks</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )}/>
                        <Button type="button" variant="ghost" size="icon" className="col-span-1" onClick={() => remove(index)}><Trash2 className="h-4 w-4"/></Button>
                    </div>
                ))}
                 <Button type="button" variant="outline" size="sm" className="mt-2 w-fit" onClick={() => append({ size: 1, uom: 'each', remarks: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4"/> Add Size
                </Button>
                <FormMessage>{form.formState.errors.packSizes?.message}</FormMessage>
              </CardContent>
            </Card>
            
            <DialogFooter className="mt-4">
              <DialogClose asChild><Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button></DialogClose>
              <Button type="submit">Save Ingredient</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

function RecipeDialog({
  recipe,
  onSave,
  children,
  masterIngredients,
  setMasterIngredients,
  recipeList,
  courseList,
  recipeCategoryList,
  uomList,
  ingredientCategoryList
}: {
  recipe?: Recipe;
  onSave: (data: Recipe) => void;
  children: React.ReactNode;
  masterIngredients: IngredientAdmin[];
  setMasterIngredients: React.Dispatch<React.SetStateAction<IngredientAdmin[]>>;
  recipeList: Recipe[];
  courseList: Course[];
  recipeCategoryList: RecipeCategory[];
  uomList: UnitOfMeasure[];
  ingredientCategoryList: IngredientCategory[];
}) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = React.useState(false);
  const [isAddIngredientOpen, setIsAddIngredientOpen] = React.useState(false);
  const [newIngredientName, setNewIngredientName] = React.useState('');
  const [currentIngredientIndex, setCurrentIngredientIndex] = React.useState<number | null>(null);
  const [isCategorizing, setIsCategorizing] = React.useState(false);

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

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: "ingredients",
  });

  const onSubmit = (data: RecipeFormValues) => {
    const id = recipe?.id || `new-${Date.now()}`;
    const category = recipeCategoryList.find(c => c.id === data.categoryId)!;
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

  const handleNewIngredientSave = (newIngredient: IngredientAdmin) => {
    setMasterIngredients(prev => {
        const newList = [...prev, newIngredient];
        // Note: In a real app, this would be an API call.
        // For now, we simulate persistence for other components.
        // localStorage.setItem('ingredients', JSON.stringify(newList));
        return newList;
    });
    if (currentIngredientIndex !== null) {
      const currentIngredientField = form.getValues(`ingredients.${currentIngredientIndex}`);
      update(currentIngredientIndex, { ...currentIngredientField, id: newIngredient.id });
    }
    setIsAddIngredientOpen(false);
    setNewIngredientName('');
    setCurrentIngredientIndex(null);
  };
  
  const handleIngredientSelect = (value: string, index: number) => {
    const itemType = form.watch(`ingredients.${index}.type`);
    const sourceList = itemType === 'ingredient' ? masterIngredients : recipeList;
    const existingItem = sourceList.find(i => i.name.toLowerCase() === value.toLowerCase() || i.id === value);

    if (existingItem) {
       const currentIngredientField = form.getValues(`ingredients.${index}`);
       update(index, { ...currentIngredientField, id: existingItem.id });
    } else if (itemType === 'ingredient') {
        setNewIngredientName(value);
        setCurrentIngredientIndex(index);
        setIsAddIngredientOpen(true);
    }
  };
  
  const handleAutoCategorize = async () => {
    const name = form.getValues('name');
    const description = form.getValues('description');

    if (!name) return;

    setIsCategorizing(true);
    try {
      const result = await categorizeRecipe({ name, description, categories: recipeCategoryList });
      if (result.categoryId && recipeCategoryList.some(c => c.id === result.categoryId)) {
        form.setValue('categoryId', result.categoryId, { shouldValidate: true });
         toast({
          title: "Category Suggested",
          description: `We've suggested a category based on the recipe name.`,
        });
      } else {
         toast({
          variant: "destructive",
          title: "Suggestion Failed",
          description: `Could not find a suitable category. Please select one manually.`,
        });
      }
    } catch (error) {
      console.error("Failed to categorize recipe:", error);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "An error occurred while trying to suggest a category.",
      });
    } finally {
      setIsCategorizing(false);
    }
  };


  return (
    <>
      <AddIngredientDialog 
        open={isAddIngredientOpen} 
        onOpenChange={setIsAddIngredientOpen}
        onSave={handleNewIngredientSave}
        ingredientName={newIngredientName}
        uomList={uomList}
        ingredientCategoryList={ingredientCategoryList}
      />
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
                  <FormItem><FormLabel>Recipe Name</FormLabel><FormControl><Input {...field} onBlur={handleAutoCategorize} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="categoryId" render={({ field }) => (
                  <FormItem><FormLabel>Category</FormLabel>
                    <div className="flex items-center gap-2">
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                          <SelectContent>{recipeCategoryList.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                        </Select>
                        {isCategorizing && <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />}
                    </div>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="courseIds" render={({ field }) => (
                  <FormItem><FormLabel>Courses</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button variant="outline" className="w-full justify-start text-left font-normal">
                            <div className="flex gap-1 flex-wrap">
                              {field.value?.length === 0 && 'Select courses'}
                              {field.value && field.value.length > 0 && field.value.slice(0, 3).map((id) => (
                                <Badge key={id} variant="secondary">{courseList.find(c => c.id === id)?.name || '?'}</Badge>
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
                              {courseList.map((course) => (
                                <CommandItem key={course.id} onSelect={() => {
                                    const currentIds = field.value || [];
                                    const newValue = currentIds.includes(course.id) ? currentIds.filter((id) => id !== course.id) : [...currentIds, course.id];
                                    field.onChange(newValue);
                                  }}>
                                  <Checkbox checked={field.value?.includes(course.id) || false} className="mr-2" />
                                  <span>{course.name}</span>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover><FormMessage />
                  </FormItem>
                )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              
              <Card><CardHeader><CardTitle>Ingredients</CardTitle></CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div key={field.id} className="grid grid-cols-10 gap-2 items-start">
                          <FormField control={form.control} name={`ingredients.${index}.type`} render={({ field: typeField }) => (
                              <FormItem className="col-span-2"><FormLabel>Type</FormLabel>
                                  <Select onValueChange={typeField.onChange} defaultValue={typeField.value}>
                                      <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                      <SelectContent><SelectItem value="ingredient">Ingredient</SelectItem><SelectItem value="recipe">Recipe</SelectItem></SelectContent>
                                  </Select>
                              </FormItem>
                          )}/>
                           <FormField
                              control={form.control}
                              name={`ingredients.${index}.id`}
                              render={({ field: itemField }) => (
                                <FormItem className="col-span-3 flex flex-col"><FormLabel>Name</FormLabel>
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <FormControl>
                                        <Button variant="outline" role="combobox" className={cn("justify-between", !itemField.value && "text-muted-foreground")}>
                                          {itemField.value ? getIngredientName(itemField.value, form.watch(`ingredients.${index}.type`), masterIngredients, recipeList) : "Select..."}
                                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                        </Button>
                                      </FormControl>
                                    </PopoverTrigger>
                                    <PopoverContent className="p-0 w-[300px]">
                                      <Command filter={(value, search) => {
                                          const sourceList = form.watch(`ingredients.${index}.type`) === 'ingredient' ? masterIngredients : recipeList;
                                          const item = sourceList.find(i => i.id === value);
                                          if (item?.name.toLowerCase().includes(search.toLowerCase())) return 1;
                                          return 0;
                                        }}>
                                        <CommandInput placeholder="Search..." onValueChange={(search) => {
                                            if (!(form.watch(`ingredients.${index}.type`) === 'ingredient' ? masterIngredients : recipeList).some(i => i.name.toLowerCase() === search.toLowerCase())) {
                                                setNewIngredientName(search);
                                            }
                                        }}/>
                                        <CommandList>
                                            <CommandEmpty>
                                              {form.watch(`ingredients.${index}.type`) === 'ingredient' ? (
                                                <Button type="button" variant="outline" className="w-full" onClick={() => handleIngredientSelect(newIngredientName, index)}>
                                                  <PlusCircle className="mr-2"/> Add "{newIngredientName}"
                                                </Button>
                                              ) : "No recipe found." }
                                            </CommandEmpty>
                                            <CommandGroup>
                                            {(form.watch(`ingredients.${index}.type`) === 'ingredient' ? masterIngredients : recipeList).map(item => (
                                                <CommandItem key={item.id} value={item.id} onSelect={() => {
                                                    form.setValue(`ingredients.${index}.id`, item.id)
                                                }}>{item.name}</CommandItem>
                                            ))}
                                            </CommandGroup>
                                        </CommandList>
                                      </Command>
                                    </PopoverContent>
                                  </Popover>
                                </FormItem>
                              )}
                            />
                          <FormField control={form.control} name={`ingredients.${index}.quantity`} render={({ field }) => (
                              <FormItem className="col-span-2"><FormLabel>Quantity</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl></FormItem>
                          )}/>
                          <FormField control={form.control} name={`ingredients.${index}.uom`} render={({ field }) => (
                              <FormItem className="col-span-2"><FormLabel>UOM</FormLabel>
                                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                                      <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                      <SelectContent>{uomList.map(u => <SelectItem key={u.id} value={u.abbreviation as string}>{u.abbreviation}</SelectItem>)}</SelectContent>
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
    </>
  );
}

export default function RecipesPage() {
  const { toast } = useToast();
  const [recipeList, setRecipeList] = React.useState<Recipe[]>(defaultRecipes);
  const [masterIngredients, setMasterIngredients] = React.useState<IngredientAdmin[]>(defaultIngredients);
  const [courseList, setCourseList] = React.useState<Course[]>(defaultCourses);
  const [recipeCategoryList, setRecipeCategoryList] = React.useState<RecipeCategory[]>([]);
  const [uomList, setUomList] = React.useState<UnitOfMeasure[]>([]);
  const [ingredientCategoryList, setIngredientCategoryList] = React.useState<IngredientCategory[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const [uoms, recipeCats, ingredientCats] = await Promise.all([
            getUoms(),
            getRecipeCategories(),
            getIngredientCategories(),
        ]);
        setUomList(uoms);
        setRecipeCategoryList(recipeCats);
        setIngredientCategoryList(ingredientCats);
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not fetch required data." });
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [toast]);
  
  const handleSave = (recipe: Recipe) => {
    setRecipeList(prevList => {
      const isEditing = prevList.some(r => r.id === recipe.id);
      if (isEditing) {
        toast({ title: "Success", description: `Recipe "${recipe.name}" updated.` });
        return prevList.map(r => r.id === recipe.id ? recipe : r);
      }
      toast({ title: "Success", description: `Recipe "${recipe.name}" added.` });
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
      const recipeToDelete = recipeList.find(r => r.id === id);
      setRecipeList(prevList => prevList.filter(r => r.id !== id));
       if (recipeToDelete) {
        toast({ title: "Success", description: `Recipe "${recipeToDelete.name}" deleted.` });
      }
    }
  };

  const groupedRecipesByCourse = React.useMemo(() => {
    const grouped = courseList.reduce((acc, course) => {
        acc[course.id] = { ...course, recipes: [] };
        return acc;
    }, {} as Record<string, Course & { recipes: Recipe[] }>);

    const unassignedRecipes: Recipe[] = [];

    recipeList.forEach(recipe => {
        if (recipe.courseIds && recipe.courseIds.length > 0) {
            recipe.courseIds.forEach(courseId => {
                if (grouped[courseId]) {
                    grouped[courseId].recipes.push(recipe);
                } else {
                    // This case handles recipes assigned to a course that might not exist in the courseList
                    unassignedRecipes.push(recipe);
                }
            });
        } else {
            unassignedRecipes.push(recipe);
        }
    });
    
    // Clean up courses that have no recipes
    const result = Object.values(grouped).filter(course => course.recipes.length > 0);

    if (unassignedRecipes.length > 0) {
        result.push({
            id: 'unassigned',
            name: 'Unassigned Recipes',
            courseTypeId: '',
            programManagerId: '',
            facilitatorIds: [],
            recipes: unassignedRecipes
        });
    }

    return result;
  }, [recipeList, courseList]);
  
  if (isLoading) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recipe Management</CardTitle>
              <CardDescription>
                Browse, create, and manage all {recipeList.length} of your recipes, grouped by course.
              </CardDescription>
            </div>
            <RecipeDialog 
              onSave={handleSave} 
              masterIngredients={masterIngredients}
              setMasterIngredients={setMasterIngredients}
              recipeList={recipeList}
              courseList={courseList}
              recipeCategoryList={recipeCategoryList}
              uomList={uomList}
              ingredientCategoryList={ingredientCategoryList}
            >
              <Button>
                <PlusCircle className="mr-2" />
                Add Recipe
              </Button>
            </RecipeDialog>
          </CardHeader>
        </Card>

        <div className="space-y-8">
          {groupedRecipesByCourse.sort((a, b) => a.name.localeCompare(b.name)).map((course) => (
            <Card key={course.id}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <School className="w-6 h-6 text-muted-foreground"/>
                  <CardTitle className="font-headline text-2xl">{course.name}</CardTitle>
                  <Badge variant="outline">{course.recipes.length} {course.recipes.length === 1 ? 'recipe' : 'recipes'}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Recipe Category</TableHead>
                      <TableHead>Assigned Courses</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {course.recipes.sort((a,b) => a.name.localeCompare(b.name)).map(recipe => (
                      <TableRow key={recipe.id}>
                        <TableCell className="font-medium">
                          <Link href={`/recipes/${recipe.id}`} className="hover:underline">
                            {recipe.name}
                          </Link>
                        </TableCell>
                         <TableCell>
                            <Badge variant="secondary">{recipe.category.name}</Badge>
                        </TableCell>
                        <TableCell>
                           <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline" size="sm" className="w-[200px] justify-start text-left font-normal">
                                  <div className="flex gap-1 flex-wrap items-center">
                                    {recipe.courseIds && recipe.courseIds.length > 0 ? (
                                      recipe.courseIds.slice(0, 2).map(id => <Badge key={id} variant="secondary">{courseList.find(c => c.id === id)?.name || '?'}</Badge>)
                                    ) : (
                                      <span className="text-muted-foreground">Assign courses</span>
                                    )}
                                     {recipe.courseIds && recipe.courseIds.length > 2 && (
                                        <Badge variant="outline">+{recipe.courseIds.length - 2}</Badge>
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
                                      {courseList.map((courseItem) => (
                                        <CommandItem
                                          key={courseItem.id}
                                          onSelect={() => {
                                            const currentIds = recipe.courseIds || [];
                                            const newIds = currentIds.includes(courseItem.id)
                                              ? currentIds.filter((id) => id !== courseItem.id)
                                              : [...currentIds, courseItem.id];
                                            handleCourseChange(recipe.id, newIds);
                                          }}
                                        >
                                          <Checkbox
                                            checked={recipe.courseIds?.includes(courseItem.id)}
                                            className="mr-2"
                                          />
                                          <span>{courseItem.name}</span>
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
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
                              <RecipeDialog 
                                recipe={recipe} 
                                onSave={handleSave}
                                masterIngredients={masterIngredients}
                                setMasterIngredients={setMasterIngredients}
                                recipeList={recipeList}
                                courseList={courseList}
                                recipeCategoryList={recipeCategoryList}
                                uomList={uomList}
                                ingredientCategoryList={ingredientCategoryList}
                              >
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
