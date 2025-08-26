
"use client";

import * as React from 'react';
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
import type { Recipe, IngredientAdmin, IngredientCategory, PackSize, UnitOfMeasure } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Loader2, Printer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getRecipes } from '@/lib/services/recipe-service';
import { getIngredients } from '@/lib/firebase/ingredients';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import { aggregateIngredients, determineBestPackaging } from '@/lib/domain/requirements-calculator';
import { useSearchParams } from 'next/navigation';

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
    uom: string;
    recommendedPack: PackSize;
    qtyToBuy: number;
}


export default function ShoppingListPage() {
    const { toast } = useToast();
    const searchParams = useSearchParams();
    const [recipes, setRecipes] = React.useState<Recipe[]>([]);
    const [ingredients, setIngredients] = React.useState<IngredientAdmin[]>([]);
    const [ingredientCategories, setIngredientCategories] = React.useState<IngredientCategory[]>([]);
    const [shoppingList, setShoppingList] = React.useState<ShoppingListItem[] | null>(null);
    const [listTitle, setListTitle] = React.useState<string>('Your Shopping List');
    const [isLoading, setIsLoading] = React.useState(true);
    const [isPreGenerated, setIsPreGenerated] = React.useState(false);
    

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
                    getRecipes({ disablePagination: true }).then(res => res.recipes),
                    getIngredients(),
                    getIngredientCategories()
                ]);
                setRecipes(recipesData);
                setIngredients(ingredientsData);
                setIngredientCategories(categoriesData);

                const preGeneratedList = searchParams.get('pre-generated');
                if (preGeneratedList) {
                    setIsPreGenerated(true);
                    try {
                        const decodedList = JSON.parse(decodeURIComponent(preGeneratedList));
                        setShoppingList(decodedList.items);
                        setListTitle(decodedList.source || 'Pre-Generated List');
                    } catch (e) {
                        console.error("Failed to parse pre-generated shopping list:", e);
                        toast({ variant: "destructive", title: "Error", description: "Could not load the pre-generated shopping list." });
                    }
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
                toast({ variant: "destructive", title: "Error", description: "Failed to load page data." });
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, [toast, searchParams]);

    const onSubmit = (data: ShoppingListFormValues) => {
        const aggregated = aggregateIngredients(data.recipeIds, 1, recipes);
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
                    uom: value.uom as string,
                    recommendedPack,
                    qtyToBuy,
                });
            }
        });
        
        finalList.sort((a, b) => a.categoryName.localeCompare(b.categoryName) || a.ingredientName.localeCompare(b.ingredientName));
        setShoppingList(finalList);
        setListTitle('Generated from selected recipes');
    };

    if (isLoading) {
        return <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>;
    }

    return (
        <div className={cn("grid grid-cols-1 gap-8", !isPreGenerated && "lg:grid-cols-3")}>
            {!isPreGenerated && (
                <div className="lg:col-span-1">
                    <Card>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <CardHeader>
                                <CardTitle>Generate Ad-Hoc List</CardTitle>
                                <CardDescription>
                                    Select recipes to create a simple shopping list, assuming a quantity of one for each.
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
            )}
            <div className={cn("lg:col-span-2", isPreGenerated && "lg:col-span-3")}>
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle>{listTitle}</CardTitle>
                                <CardDescription>
                                    Here are the consolidated ingredients required, with recommended purchasing quantities.
                                </CardDescription>
                            </div>
                            {shoppingList && (
                                <Button variant="outline" onClick={() => window.print()}>
                                    <Printer className="mr-2 h-4 w-4" />
                                    Print
                                </Button>
                            )}
                        </div>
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
                                            <TableCell>{item.totalRequired.toFixed(2)} {item.uom}</TableCell>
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
                                <p>This list has no ingredients.</p>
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
    );
}
