
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import type { Recipe, IngredientAdmin, IngredientCategory, RecipeIngredient, UOM, PackSize } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getRecipes } from '@/lib/firebase/recipes';
import { getIngredients } from '@/lib/firebase/ingredients';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';

const shoppingListSchema = z.object({
  recipeIds: z.array(z.string()).min(1, 'Please select at least one recipe.'),
});

type ShoppingListFormValues = z.infer<typeof shoppingListSchema>;

interface ShoppingListItem {
    categoryId: string;
    categoryName: string;
    ingredientId: string;
    ingredientName: string;
    totalRequired: number;
    uom: UOM | (string & {});
    recommendedPack: PackSize;
    qtyToBuy: number;
}


export default function ShoppingListPage() {
    const { toast } = useToast();
    const [recipes, setRecipes] = React.useState<Recipe[]>([]);
    const [ingredients, setIngredients] = React.useState<IngredientAdmin[]>([]);
    const [ingredientCategories, setIngredientCategories] = React.useState<IngredientCategory[]>([]);
    const [shoppingList, setShoppingList] = React.useState<ShoppingListItem[] | null>(null);
    const [isLoading, setIsLoading] = React.useState(true);
    

    const form = useForm<ShoppingListFormValues>({
        resolver: zodResolver(shoppingListSchema),
        defaultValues: {
            recipeIds: [],
        },
    });
    
    React.useEffect(() => {
        const fetchInitialData = async () => {
            setIsLoading(true);
            try {
                const [recipesData, ingredientsData, categoriesData] = await Promise.all([
                    getRecipes(),
                    getIngredients(),
                    getIngredientCategories()
                ]);
                setRecipes(recipesData);
                setIngredients(ingredientsData);
                setIngredientCategories(categoriesData);
            } catch (error) {
                console.error("Failed to fetch data:", error);
                toast({ variant: "destructive", title: "Error", description: "Failed to load page data." });
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, [toast]);

    const aggregateIngredients = (selectedRecipeIds: string[]): Map<string, { total: number; uom: UOM | (string & {}) }> => {
        const ingredientTotals = new Map<string, { total: number; uom: UOM | (string & {}) }>();

        function processIngredients(recipeIngredients: RecipeIngredient[]) {
            recipeIngredients.forEach(ing => {
                if (ing.type === 'recipe') {
                    const subRecipe = recipes.find(r => r.id === ing.id);
                    if (subRecipe) {
                        // This assumes the quantity of the sub-recipe is 1. 
                        // A more advanced version would multiply by ing.quantity.
                        processIngredients(subRecipe.ingredients);
                    }
                } else {
                    const existing = ingredientTotals.get(ing.id);
                    if (existing) {
                        // Note: This simple aggregation assumes UOMs are the same.
                        // A real implementation would need a conversion system.
                        existing.total += ing.quantity;
                    } else {
                        ingredientTotals.set(ing.id, { total: ing.quantity, uom: ing.uom });
                    }
                }
            });
        }
        
        const selectedRecipes = recipes.filter(r => selectedRecipeIds.includes(r.id));
        selectedRecipes.forEach(recipe => processIngredients(recipe.ingredients));

        return ingredientTotals;
    };
    
    const determineBestPackaging = (ingredient: IngredientAdmin, requiredQty: number): { recommendedPack: PackSize, qtyToBuy: number } => {
        const defaultPack: PackSize = { size: 1, uom: 'each' };
        if (!ingredient.packSizes || ingredient.packSizes.length === 0) {
            return { recommendedPack: defaultPack, qtyToBuy: Math.ceil(requiredQty) };
        }

        // Find the pack size that is closest to the required quantity without being too small,
        // or the largest one if all are smaller.
        let bestPack = ingredient.packSizes.reduce((best, current) => {
            if (current.size >= requiredQty) {
                // Of the packs that are big enough, find the smallest one
                return (best.size >= requiredQty && current.size < best.size) ? current : best;
            } else {
                 // Of the packs that are too small, find the largest one
                 return current.size > best.size ? current : best;
            }
        }, ingredient.packSizes[0] ?? defaultPack);
        
        // If the best pack is still smaller than what's needed, find the largest available pack.
        if (bestPack.size < requiredQty) {
           bestPack = ingredient.packSizes.reduce((largest, current) => current.size > largest.size ? current : largest, bestPack);
        }

        const qtyToBuy = Math.ceil(requiredQty / bestPack.size);
        
        return { recommendedPack: bestPack, qtyToBuy };
    }

    const onSubmit = (data: ShoppingListFormValues) => {
        const aggregated = aggregateIngredients(data.recipeIds);
        const finalList: ShoppingListItem[] = [];

        aggregated.forEach((value, key) => {
            const ingredient = ingredients.find(i => i.id === key);
            if (ingredient) {
                const category = ingredientCategories.find(c => c.id === ingredient.categoryId);
                const { recommendedPack, qtyToBuy } = determineBestPackaging(ingredient, value.total);
                finalList.push({
                    categoryId: ingredient.categoryId,
                    categoryName: category?.name || 'Uncategorized',
                    ingredientId: ingredient.id,
                    ingredientName: ingredient.name,
                    totalRequired: value.total,
                    uom: value.uom,
                    recommendedPack,
                    qtyToBuy,
                });
            }
        });
        
        // Group by category
        finalList.sort((a, b) => a.categoryName.localeCompare(b.categoryName));
        setShoppingList(finalList);
    };

    if (isLoading) {
        return <MainLayout>
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        </MainLayout>;
    }

    return (
        <MainLayout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <Card>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <CardHeader>
                                <CardTitle>Generate Shopping List</CardTitle>
                                <CardDescription>
                                    Select the recipes you plan to make, and we'll calculate all the ingredients you need to buy.
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <h4 className="font-medium">Select Recipes</h4>
                                    <ScrollArea className="h-96 w-full rounded-md border p-4">
                                        {recipes.length === 0 && <p className="text-muted-foreground text-sm text-center">No recipes available to select.</p>}
                                        {recipes.map((recipe) => (
                                            <div key={recipe.id} className="flex items-center space-x-2 mb-2">
                                                <Checkbox
                                                    id={recipe.id}
                                                    onCheckedChange={(checked) => {
                                                        const currentIds = form.getValues('recipeIds');
                                                        if (checked) {
                                                            form.setValue('recipeIds', [...currentIds, recipe.id]);
                                                        } else {
                                                            form.setValue('recipeIds', currentIds.filter(id => id !== recipe.id));
                                                        }
                                                    }}
                                                    checked={form.watch('recipeIds').includes(recipe.id)}
                                                />
                                                <label htmlFor={recipe.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                    {recipe.name}
                                                </label>
                                            </div>
                                        ))}
                                    </ScrollArea>
                                    {form.formState.errors.recipeIds && <p className="text-sm font-medium text-destructive">{form.formState.errors.recipeIds.message}</p>}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full">
                                    <ShoppingCart className="mr-2 h-4 w-4" /> Generate List
                                </Button>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Shopping List</CardTitle>
                            <CardDescription>
                                Here are the consolidated ingredients required for your selected recipes, with recommended purchasing quantities.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                           {shoppingList ? (
                             shoppingList.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Category</TableHead>
                                            <TableHead>Ingredient</TableHead>
                                            <TableHead>Total Requirement</TableHead>
                                            <TableHead>Packaging</TableHead>
                                            <TableHead className="text-right">QTY to Buy</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {shoppingList.map((item) => (
                                            <TableRow key={item.ingredientId}>
                                                <TableCell><Badge variant="outline">{item.categoryName}</Badge></TableCell>
                                                <TableCell className="font-medium">{item.ingredientName}</TableCell>
                                                <TableCell>{item.totalRequired} {item.uom}</TableCell>
                                                <TableCell>
                                                    <Badge variant="secondary">
                                                        {item.recommendedPack.size} {item.recommendedPack.uom}
                                                        {item.recommendedPack.remarks && ` (${item.recommendedPack.remarks})`}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right font-bold text-lg">{item.qtyToBuy}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             ) : (
                                <div className="text-center text-muted-foreground py-12">
                                    <p>Your selected recipes have no ingredients, or the ingredients are not in the master list.</p>
                                </div>
                             )
                           ) : (
                                <div className="text-center text-muted-foreground py-12">
                                    <p>Select recipes and click "Generate List" to see your shopping list here.</p>
                                </div>
                           )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
