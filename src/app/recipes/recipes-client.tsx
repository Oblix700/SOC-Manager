
"use client";

import * as React from 'react';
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
import { addIngredient } from '@/lib/firebase/ingredients';
import type { Recipe, IngredientAdmin, Course, RecipeCategory, UnitOfMeasure, IngredientCategory } from '@/lib/types';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Trash2, MoreVertical, ChevronsUpDown, Loader2, School, Search, Sparkles, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxItem } from '@/components/ui/dropdown-menu';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { addRecipe, updateRecipe, deleteRecipe, getRecipes } from '@/lib/services/recipe-service';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { categorizeRecipe } from '@/app/api/genkit/flows/categorize-recipe-flow';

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
  recipeNumber: z.coerce.number().optional(),
});

type RecipeFormValues = z.infer<typeof recipeSchema>;

const getIngredientName = (id: string, type: 'ingredient' | 'recipe', ingredients: IngredientAdmin[], recipes: Recipe[]) => {
  if (type === 'ingredient') {
    return ingredients.find(i => i.id === id)?.name || 'Unknown Ingredient';
  }
  return recipes.find(r => r.id === id)?.name || 'Unknown Recipe';
}

function AddIngredientDialog({ open, onOpenChange, onSave, ingredientName, uomList, ingredientCategoryList }: { open: boolean, onOpenChange: (open: boolean) => void, onSave: (newIngredient: IngredientAdmin) => void, ingredientName: string, uomList: UnitOfMeasure[], ingredientCategoryList: IngredientCategory[] }) {
  const { toast } = useToast();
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

  const onSubmit = async (data: NewIngredientFormValues) => {
    try {
        const newIngredient = await addIngredient(data);
        onSave(newIngredient);
        toast({ title: "Success", description: "New ingredient added to master list." });
        onOpenChange(false);
    } catch(e) {
        toast({ variant: "destructive", title: "Error", description: "Failed to add ingredient." });
    }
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

  const onSubmit = async (data: RecipeFormValues) => {
    const category = recipeCategoryList.find(c => c.id === data.categoryId);
    if (!category) {
        toast({ variant: "destructive", title: "Error", description: "Invalid recipe category." });
        return;
    }

    try {
        const recipeData = { ...data, category, courseIds: data.courseIds || [] };
        if (recipe?.id) {
            await updateRecipe(recipe.id, recipeData);
            onSave({ ...recipe, ...recipeData, id: recipe.id });
            toast({ title: "Success", description: "Recipe updated successfully." });
        } else {
            const newRecipe = await addRecipe(recipeData);
            onSave(newRecipe);
            toast({ title: "Success", description: "Recipe added successfully." });
        }
        setIsOpen(false);
        form.reset();
    } catch (error) {
        console.error("Failed to save recipe:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save recipe." });
    }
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
    setMasterIngredients(prev => [...prev, newIngredient].sort((a, b) => a.name.localeCompare(b.name)));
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

    if (!name || form.getValues('categoryId')) return;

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
                        <Button type="button" size="icon" variant="outline" onClick={handleAutoCategorize} disabled={isCategorizing}>
                          {isCategorizing ? <Loader2 className="h-4 w-4 animate-spin"/> : <Sparkles className="h-4 w-4" />}
                          <span className="sr-only">Auto-categorize</span>
                        </Button>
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
                    <Button type="button" variant="outline" size="sm" onClick={() => append({ id: '', type: 'ingredient', quantity: 1, uom: 'each' })}>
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

interface RecipesClientProps {
  initialMasterIngredients: IngredientAdmin[];
  initialCourseList: Course[];
  initialRecipeCategoryList: RecipeCategory[];
  initialUomList: UnitOfMeasure[];
  initialIngredientCategoryList: IngredientCategory[];
}

export function RecipesClient({
  initialMasterIngredients,
  initialCourseList,
  initialRecipeCategoryList,
  initialUomList,
  initialIngredientCategoryList,
}: RecipesClientProps) {
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [recipeList, setRecipeList] = React.useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasMore, setHasMore] = React.useState(true);
  const [lastDocId, setLastDocId] = React.useState<string | null>(null);
  const [masterIngredients, setMasterIngredients] = React.useState<IngredientAdmin[]>(initialMasterIngredients);
  const [searchTerm, setSearchTerm] = React.useState('');
  
  const categoryFilter = searchParams.get('category') || 'all';
  const courseFilter = searchParams.get('course') || 'all';
  
  React.useEffect(() => {
    const fetchAndSetRecipes = async () => {
        setIsLoading(true);
        const startAfter = searchParams.get('startAfter');
        const { recipes, hasMore: newHasMore, lastDocId: newLastDocId } = await getRecipes({
            categoryId: categoryFilter === 'all' ? undefined : categoryFilter,
            courseId: courseFilter === 'all' ? undefined : courseFilter,
            startAfterDocId: startAfter || undefined
        });

        if (startAfter) {
            setRecipeList(prev => [...prev, ...recipes]);
        } else {
            setRecipeList(recipes);
        }
        setHasMore(newHasMore);
        setLastDocId(newLastDocId);
        setIsLoading(false);
    };

    fetchAndSetRecipes();
  }, [searchParams, categoryFilter, courseFilter]);

  const handleFilterChange = (key: 'category' | 'course', value: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (value === 'all') {
      current.delete(key);
    } else {
      current.set(key, value);
    }
    current.delete('startAfter');
    const search = current.toString();
    const query = search ? `?${search}` : "";
    router.push(`${pathname}${query}`);
  };

  const handleLoadMore = () => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (lastDocId) {
      current.set('startAfter', lastDocId);
    }
    const search = current.toString();
    const query = search ? `?${search}` : "";
    router.push(`${pathname}${query}`);
  };


  const filteredRecipes = React.useMemo(() => {
    return recipeList
      .filter(recipe =>
        recipe.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [recipeList, searchTerm]);

  const handleSave = (savedRecipe: Recipe) => {
    setRecipeList(prevList => {
      const isEditing = prevList.some(r => r.id === savedRecipe.id);
      if (isEditing) {
        return prevList.map(r => r.id === savedRecipe.id ? savedRecipe : r);
      }
      return [...prevList, savedRecipe].sort((a,b) => a.name.localeCompare(b.name));
    });
  };
  
  const handleCourseChange = async (recipeId: string, newCourseIds: string[]) => {
    const recipeToUpdate = recipeList.find(r => r.id === recipeId);
    if(recipeToUpdate) {
        try {
            const updatedData = { ...recipeToUpdate, courseIds: newCourseIds };
            await updateRecipe(recipeId, { courseIds: newCourseIds });
            handleSave(updatedData);
            toast({ title: "Success", description: "Recipe courses updated." })
        } catch(e) {
            toast({ variant: "destructive", title: "Error", description: "Failed to update courses." })
        }
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      const recipeToDelete = recipeList.find(r => r.id === id);
      try {
          await deleteRecipe(id);
          setRecipeList(prevList => prevList.filter(r => r.id !== id));
          if (recipeToDelete) {
            toast({ title: "Success", description: `Recipe "${recipeToDelete.name}" deleted.` });
          }
      } catch(e) {
        toast({ variant: "destructive", title: "Error", description: "Failed to delete recipe." });
      }
    }
  };

  return (
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                <CardTitle>Recipe Management</CardTitle>
                <CardDescription>
                    Browse, create, and manage all your recipes.
                </CardDescription>
                </div>
                 <RecipeDialog 
                    onSave={handleSave} 
                    masterIngredients={masterIngredients}
                    setMasterIngredients={setMasterIngredients}
                    recipeList={recipeList}
                    courseList={initialCourseList}
                    recipeCategoryList={initialRecipeCategoryList}
                    uomList={initialUomList}
                    ingredientCategoryList={initialIngredientCategoryList}
                    >
                    <Button>
                        <PlusCircle className="mr-2" />
                        Add Recipe
                    </Button>
                </RecipeDialog>
            </div>
             <div className="mt-4 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search by recipe name..."
                    className="pl-8 sm:w-full"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">No.</TableHead>
                  <TableHead>Recipe</TableHead>
                  <TableHead>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="pl-0">
                          Category
                          <ArrowDown className="ml-2 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuCheckboxItem
                          checked={!categoryFilter || categoryFilter === 'all'}
                          onSelect={() => handleFilterChange('category', 'all')}
                        >
                          All Categories
                        </DropdownMenuCheckboxItem>
                        {initialRecipeCategoryList.map((category) => (
                          <DropdownMenuCheckboxItem
                            key={category.id}
                            checked={categoryFilter === category.id}
                            onSelect={() => handleFilterChange('category', category.id)}
                          >
                            {category.name}
                          </DropdownMenuCheckboxItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                  <TableHead>
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="pl-0">
                          Course
                          <ArrowDown className="ml-2 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        <DropdownMenuCheckboxItem
                          checked={!courseFilter || courseFilter === 'all'}
                          onSelect={() => handleFilterChange('course', 'all')}
                        >
                          All Courses
                        </DropdownMenuCheckboxItem>
                        {initialCourseList.map((course) => (
                          <DropdownMenuCheckboxItem
                            key={course.id}
                            checked={courseFilter === course.id}
                            onSelect={() => handleFilterChange('course', course.id)}
                          >
                            {course.name}
                          </DropdownMenuCheckboxItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading && recipeList.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                        </TableCell>
                    </TableRow>
                ) : filteredRecipes.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">
                      No recipes found matching your filters.
                    </TableCell>
                  </TableRow>
                ) : (
                    filteredRecipes.sort((a,b) => a.recipeNumber - b.recipeNumber).map(recipe => (
                    <TableRow key={recipe.id}>
                        <TableCell className="font-medium">{recipe.recipeNumber}</TableCell>
                        <TableCell>
                          <Link href={`/recipes/${recipe.id}`} className="hover:underline font-medium">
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
                                    recipe.courseIds.slice(0, 2).map(id => <Badge key={id} variant="secondary">{initialCourseList.find(c => c.id === id)?.name || '?'}</Badge>)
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
                                    {initialCourseList.map((courseItem) => (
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
                                courseList={initialCourseList}
                                recipeCategoryList={initialRecipeCategoryList}
                                uomList={initialUomList}
                                ingredientCategoryList={initialIngredientCategoryList}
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
                    ))
                )}
              </TableBody>
            </Table>
          </CardContent>
          {hasMore && (
            <CardFooter className="justify-center">
              <Button onClick={handleLoadMore} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Load More Recipes
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
  );
}
