
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import type { Recipe, IngredientAdmin } from '@/lib/types';
import { notFound, useParams } from 'next/navigation';
import { getRecipe } from '@/lib/firebase/recipes';
import { getIngredients } from '@/lib/firebase/ingredients';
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
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ChefHat, Leaf, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function RecipePage() {
  const params = useParams();
  const { toast } = useToast();
  const [recipe, setRecipe] = React.useState<Recipe | null>(null);
  const [allRecipes, setAllRecipes] = React.useState<Recipe[]>([]);
  const [allIngredients, setAllIngredients] = React.useState<IngredientAdmin[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  
  const id = params.id as string;

  React.useEffect(() => {
    if (!id) return;
    
    const fetchData = async () => {
        try {
            setIsLoading(true);
            const [currentRecipe, ingredients, recipes] = await Promise.all([
                getRecipe(id),
                getIngredients(),
                // In a real app, you might just fetch recipes needed for sub-recipes
                // For simplicity, we fetch all here.
                [] // getRecipes() can be added here if needed
            ]);

            if (currentRecipe) {
                setRecipe(currentRecipe);
            }
            setAllIngredients(ingredients);
            setAllRecipes(recipes);

        } catch (error) {
            console.error("Failed to fetch recipe details:", error);
            toast({ variant: 'destructive', title: 'Error', description: 'Could not load recipe details.'})
        } finally {
            setIsLoading(false);
        }
    };
    
    fetchData();
  }, [id, toast]);

  if (isLoading) {
    return <MainLayout>
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    </MainLayout>;
  }

  if (!recipe) {
    return (
        <MainLayout>
            <div className="flex flex-col gap-8">
                 <div>
                    <Button asChild variant="outline" size="sm">
                        <Link href="/recipes">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Recipes
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-4xl">Recipe Not Found</CardTitle>
                        <CardDescription className="mt-4 text-base">This recipe could not be found. It may have been deleted or the link is incorrect.</CardDescription>
                    </CardHeader>
                </Card>
            </div>
        </MainLayout>
    )
  }
  
  const getIngredientName = (ingredientId: string, type: 'ingredient' | 'recipe') => {
    if (type === 'ingredient') {
      return allIngredients.find(i => i.id === ingredientId)?.name;
    }
    // For now, we are not fetching all recipes for sub-recipe name lookup
    return recipe.ingredients.find(i => i.id === ingredientId) ? 'Sub-Recipe' : 'Unknown';
  };

  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <div>
          <Button asChild variant="outline" size="sm">
            <Link href="/recipes">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Recipes
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              <div className="w-full">
                <Badge variant="secondary">{recipe.category.name}</Badge>
                <CardTitle className="mt-2 font-headline text-4xl">{recipe.name}</CardTitle>

                <p className="mt-4 text-base text-muted-foreground">{recipe.description}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <h3 className="font-headline text-2xl mb-4">Ingredients</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Type</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Unit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recipe.ingredients.map((ingredient, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Badge variant={ingredient.type === 'recipe' ? 'default' : 'secondary'} className="gap-1">
                        {ingredient.type === 'recipe' ? <ChefHat className="h-3.5 w-3.5"/> : <Leaf className="h-3.5 w-3.5" />}
                        {ingredient.type.charAt(0).toUpperCase() + ingredient.type.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">
                      {getIngredientName(ingredient.id, ingredient.type) || 'Unknown'}
                    </TableCell>
                    <TableCell>{ingredient.quantity}</TableCell>
                    <TableCell>{ingredient.uom}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
