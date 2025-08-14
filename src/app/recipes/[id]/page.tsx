
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import { allIngredients as defaultIngredients, allRecipes as defaultRecipes } from '@/lib/data';
import type { Recipe, IngredientAdmin } from '@/lib/types';
import { notFound } from 'next/navigation';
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
import { ArrowLeft, ChefHat, Leaf } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RecipePage({ params }: { params: { id: string } }) {
  const [recipe, setRecipe] = React.useState<Recipe | null>(null);
  const [allRecipes, setAllRecipes] = React.useState<Recipe[]>([]);
  const [allIngredients, setAllIngredients] = React.useState<IngredientAdmin[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    try {
      const storedRecipes = localStorage.getItem('recipes');
      const recipes = storedRecipes ? JSON.parse(storedRecipes) : defaultRecipes;
      setAllRecipes(recipes);

      const storedIngredients = localStorage.getItem('ingredients');
      const ingredients = storedIngredients ? JSON.parse(storedIngredients) : defaultIngredients;
      setAllIngredients(ingredients);
      
      const currentRecipe = recipes.find((r: Recipe) => r.id === params.id);
      setRecipe(currentRecipe || null);
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      setAllRecipes(defaultRecipes);
      setAllIngredients(defaultIngredients);
      const currentRecipe = defaultRecipes.find((r: Recipe) => r.id === params.id);
      setRecipe(currentRecipe || null);
    }
    setIsLoading(false);
  }, [params.id]);

  if (isLoading) {
    return <MainLayout><div>Loading recipe...</div></MainLayout>;
  }

  if (!recipe) {
    notFound();
  }
  
  const getIngredientName = (id: string, type: 'ingredient' | 'recipe') => {
    if (type === 'ingredient') {
      return allIngredients.find(i => i.id === id)?.name;
    }
    return allRecipes.find(r => r.id === id)?.name;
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
                <CardDescription className="mt-4 text-base">{recipe.description}</CardDescription>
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
