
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
import { Button } from '@/components/ui/button';
import type { Recipe, IngredientAdmin } from '@/lib/types';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { ChevronsUpDown, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { getIngredients } from '@/lib/firebase/ingredients';
import { getRecipes } from '@/lib/firebase/recipes';

interface ComboboxItem {
    id: string;
    name: string;
}

const Combobox = ({
    items,
    value,
    onChange,
    placeholder,
    searchPlaceholder,
    emptyText,
}: {
    items: ComboboxItem[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    searchPlaceholder: string;
    emptyText: string;
}) => {
    const [open, setOpen] = React.useState(false);
    const selectedItem = items.find((item) => item.id === value);

    const handleFilter = (value: string, search: string) => {
        const item = items.find(i => i.id === value);
        if (item?.name.toLowerCase().includes(search.toLowerCase())) {
            return 1;
        }
        return 0;
    };


    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                >
                    {selectedItem ? selectedItem.name : placeholder}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command filter={handleFilter}>
                    <CommandInput placeholder={searchPlaceholder} />
                    <CommandList>
                        <CommandEmpty>{emptyText}</CommandEmpty>
                        <CommandGroup>
                            {items.map((item) => (
                                <CommandItem
                                    key={item.id}
                                    value={item.id} // Use ID for value to enable custom filtering
                                    onSelect={() => {
                                        onChange(item.id);
                                        setOpen(false);
                                    }}
                                >
                                    {item.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};

export default function QuickIngredientChangePage() {
    const { toast } = useToast();
    const [recipeList, setRecipeList] = React.useState<Recipe[]>([]);
    const [masterIngredients, setMasterIngredients] = React.useState<IngredientAdmin[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);
    
    const [fromIngredientId, setFromIngredientId] = React.useState('');
    const [toIngredientId, setToIngredientId] = React.useState('');

    React.useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const recipes = await getRecipes();
                setRecipeList(recipes);
            } catch (error) {
                console.error("Failed to fetch recipes:", error);
            }
        };
        fetchRecipes();
    }, []);

    React.useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const ingredients = await getIngredients();
                setMasterIngredients(ingredients);
            } catch (error) {
                console.error("Failed to fetch master ingredients:", error);
            }
        };
        fetchIngredients();
    }, []);

    React.useEffect(() => {
        if(recipeList.length > 0 && masterIngredients.length > 0) {
            setIsLoading(false);
        }
    }, [recipeList, masterIngredients]);


    const uniqueRecipeIngredients = React.useMemo(() => {
        const ingredientsInRecipes = new Map<string, string>();
        recipeList.forEach(recipe => {
            recipe.ingredients.forEach(ing => {
                if (ing.type === 'ingredient') {
                    const masterIngredient = masterIngredients.find(mi => mi.id === ing.id);
                    if (masterIngredient) {
                       ingredientsInRecipes.set(ing.id, masterIngredient.name);
                    }
                }
            });
        });

        return Array.from(ingredientsInRecipes, ([id, name]) => ({ id, name })).sort((a,b) => a.name.localeCompare(b.name));
    }, [recipeList, masterIngredients]);
    
    const sortedMasterIngredients = React.useMemo(() => {
        return [...masterIngredients].sort((a,b) => a.name.localeCompare(b.name))
    }, [masterIngredients]);

    const handleReplace = () => {
        if (!fromIngredientId || !toIngredientId || fromIngredientId === toIngredientId) {
             toast({
                variant: "destructive",
                title: "Invalid Selection",
                description: "Please select two different ingredients to perform a replacement.",
            });
            return;
        }

        const fromName = uniqueRecipeIngredients.find(i => i.id === fromIngredientId)?.name;
        const toName = masterIngredients.find(i => i.id === toIngredientId)?.name;

        let replacementCount = 0;
        const updatedRecipes = recipeList.map(recipe => {
            let recipeWasUpdated = false;
            const newIngredients = recipe.ingredients.map(ing => {
                if (ing.type === 'ingredient' && ing.id === fromIngredientId) {
                    replacementCount++;
                    recipeWasUpdated = true;
                    return { ...ing, id: toIngredientId };
                }
                return ing;
            });
            return recipeWasUpdated ? { ...recipe, ingredients: newIngredients } : recipe;
        });

        if (replacementCount > 0) {
            const newRecipeList = updatedRecipes.filter(r => r !== undefined) as Recipe[];
            // Here you would call a Firestore service to batch update the recipes
            // For now, we simulate the update locally.
            setRecipeList(newRecipeList);
            toast({
                title: "Replacement Successful",
                description: `Simulated replacing "${fromName}" with "${toName}" in ${replacementCount} places. Connect to a backend to save changes.`,
            });
        } else {
             toast({
                title: "No Replacements Made",
                description: `The ingredient "${fromName}" was not found in any recipes.`,
            });
        }

        setFromIngredientId('');
        setToIngredientId('');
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
            <Card>
                <CardHeader>
                    <CardTitle>Quick Ingredient Change</CardTitle>
                    <CardDescription>
                        Standardize ingredients across all recipes. Select an ingredient used in your recipes on the left,
                        and replace it with an official master ingredient from the right.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-[2fr_auto_2fr] gap-4 items-center">
                        <div className="flex flex-col gap-2">
                             <label className="text-sm font-medium">Ingredient to Replace</label>
                             <Combobox
                                items={uniqueRecipeIngredients}
                                value={fromIngredientId}
                                onChange={setFromIngredientId}
                                placeholder="Select an ingredient..."
                                searchPlaceholder="Search current ingredients..."
                                emptyText="No ingredients found."
                            />
                        </div>
                        <div className="flex justify-center mt-6">
                            <ArrowRight className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="flex flex-col gap-2">
                           <label className="text-sm font-medium">Replace With</label>
                            <Combobox
                                items={sortedMasterIngredients}
                                value={toIngredientId}
                                onChange={setToIngredientId}
                                placeholder="Select a master ingredient..."
                                searchPlaceholder="Search master ingredients..."
                                emptyText="No ingredients found."
                            />
                        </div>
                    </div>
                    <div className="mt-6 flex justify-end">
                        <Button onClick={handleReplace} disabled={!fromIngredientId || !toIngredientId}>
                            Replace Ingredient in All Recipes
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </MainLayout>
    );
}
