
"use client";

import * as React from 'react';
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
import type { Recipe, IngredientAdmin } from '@/lib/types';

interface RecipeDetailClientProps {
  recipe: Recipe;
  allIngredients: IngredientAdmin[];
  allRecipes: Recipe[];
}

export function RecipeDetailClient({ recipe, allIngredients, allRecipes }: RecipeDetailClientProps) {
  
  const getIngredientName = (ingredientId: string, type: 'ingredient' | 'recipe') => {
    if (type === 'ingredient') {
      return allIngredients.find(i => i.id === ingredientId)?.name;
    }
    return allRecipes.find(r => r.id === ingredientId)?.name || 'Unknown Sub-Recipe';
  };

  return (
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
  );
}
