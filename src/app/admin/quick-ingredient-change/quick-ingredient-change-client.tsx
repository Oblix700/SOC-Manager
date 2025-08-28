
"use client";

import * as React from 'react';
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
import { batchUpdateIngredientInRecipes, getRecipes } from '@/lib/services/recipe-service';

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
    disabled = false,
}: {
    items: ComboboxItem[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    searchPlaceholder: string;
    emptyText: string;
    disabled?: boolean;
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
                    disabled={disabled}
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

export function QuickIngredientChangeClient({ initialMasterIngredients }: { initialMasterIngredients: IngredientAdmin[] }) {
    const { toast } = useToast();
    const [recipeList, setRecipeList] = React.useState<Recipe[]>([]);
    const [masterIngredients, setMasterIngredients] = React.useState<IngredientAdmin[]>(initialMasterIngredients);
    const [isLoadingRecipes, setIsLoadingRecipes] = React.useState(true);
    
    const [fromIngredientId, setFromIngredientId] = React.useState('');
    const [toIngredientId, setToIngredientId] = React.useState('');
    const [isReplacing, setIsReplacing] = React.useState(false);

    React.useEffect(() => {
        const fetchAllRecipes = async () => {
            setIsLoadingRecipes(true);
            try {
                // This fetches all recipes, but we'll only use it to derive the ingredient list.
                const { recipes } = await getRecipes({ disablePagination: true });
                setRecipeList(recipes);
            } catch (e) {
                console.error("Failed to fetch recipes for ingredient list", e);
                toast({ variant: "destructive", title: "Error", description: "Could not load the list of ingredients from recipes."});
            } finally {
                setIsLoadingRecipes(false);
            }
        };
        fetchAllRecipes();
    }, [toast]);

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

    const handleReplace = async () => {
        if (!fromIngredientId || !toIngredientId || fromIngredientId === toIngredientId) {
             toast({
                variant: "destructive",
                title: "Invalid Selection",
                description: "Please select two different ingredients to perform a replacement.",
            });
            return;
        }
        
        setIsReplacing(true);
        const fromName = uniqueRecipeIngredients.find(i => i.id === fromIngredientId)?.name;
        const toName = masterIngredients.find(i => i.id === toIngredientId)?.name;

        try {
            const affectedRecipeIds = recipeList
                .filter(recipe => recipe.ingredients.some(ing => ing.type === 'ingredient' && ing.id === fromIngredientId))
                .map(recipe => recipe.id);
            
            if (affectedRecipeIds.length === 0) {
                toast({
                    title: "No Replacements Needed",
                    description: `The ingredient "${fromName}" was not found in any recipes.`,
                });
                setIsReplacing(false);
                return;
            }

            await batchUpdateIngredientInRecipes(affectedRecipeIds, fromIngredientId, toIngredientId);
            
            // Update local state to reflect the change
            const updatedRecipes = recipeList.map(recipe => {
                if (affectedRecipeIds.includes(recipe.id)) {
                    const newIngredients = recipe.ingredients.map(ing => 
                        (ing.type === 'ingredient' && ing.id === fromIngredientId) ? { ...ing, id: toIngredientId } : ing
                    );
                    return { ...recipe, ingredients: newIngredients };
                }
                return recipe;
            });
            setRecipeList(updatedRecipes);

            toast({
                title: "Replacement Successful",
                description: `Replaced "${fromName}" with "${toName}" in ${affectedRecipeIds.length} recipe(s).`,
            });
        } catch (error) {
            console.error("Failed to replace ingredient:", error);
            toast({
                variant: "destructive",
                title: "Replacement Failed",
                description: "An error occurred while updating recipes in the database.",
            });
        } finally {
            setIsReplacing(false);
            setFromIngredientId('');
            setToIngredientId('');
        }
    };

    return (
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
                         {isLoadingRecipes ? (
                             <Button variant="outline" disabled className="w-full justify-start"><Loader2 className="mr-2 h-4 w-4 animate-spin"/>Loading ingredients...</Button>
                         ) : (
                            <Combobox
                                items={uniqueRecipeIngredients}
                                value={fromIngredientId}
                                onChange={setFromIngredientId}
                                placeholder="Select an ingredient..."
                                searchPlaceholder="Search current ingredients..."
                                emptyText="No ingredients found."
                            />
                         )}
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
                    <Button onClick={handleReplace} disabled={!fromIngredientId || !toIngredientId || isReplacing || isLoadingRecipes}>
                        {isReplacing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isReplacing ? 'Replacing...' : 'Replace Ingredient in All Recipes'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
