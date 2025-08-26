
"use client";

import * as React from 'react';
import Image from 'next/image';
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
import { ArrowLeft, ChefHat, Leaf, NotebookText, Star } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { Recipe, IngredientAdmin, RecipeIngredient, TextIngredient } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface RecipeDetailClientProps {
  recipe: Recipe;
  allIngredients: IngredientAdmin[];
  allRecipes: Recipe[];
}

function isRecipeIngredient(ingredient: any): ingredient is RecipeIngredient {
    return ingredient && typeof ingredient.id === 'string' && typeof ingredient.type === 'string' && typeof ingredient.quantity === 'number';
}

function isTextIngredient(ingredient: any): ingredient is TextIngredient {
    return ingredient && typeof ingredient.text === 'string' && !ingredient.id;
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
              <CardDescription className="mt-4 text-base text-muted-foreground">{recipe.description}</CardDescription>
            </div>
             <div className="w-full md:w-1/3 aspect-video relative">
                <Image
                    src="https://picsum.photos/600/400"
                    alt={`Image of ${recipe.name}`}
                    data-ai-hint="recipe food"
                    fill
                    className="object-cover rounded-lg border"
                />
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div>
            <h3 className="font-headline text-2xl mb-4">Ingredients</h3>
            <div className="border rounded-lg">
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead className="w-[120px]">Type</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead>Unit</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {recipe.ingredients.map((ingredient, index) => {
                       if (isTextIngredient(ingredient)) {
                           return (
                               <TableRow key={index}>
                                   <TableCell colSpan={4}>{ingredient.text}</TableCell>
                               </TableRow>
                           );
                       }
                       if (isRecipeIngredient(ingredient)) {
                           return (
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
                           );
                       }
                       return null;
                    })}
                    </TableBody>
                </Table>
            </div>
          </div>
          
          {recipe.method && recipe.method.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="font-headline text-2xl mb-4">Method</h3>
                <div className="prose prose-sm md:prose-base max-w-none">
                  <ol className="list-decimal list-outside space-y-4 pl-5">
                    {recipe.method?.map((step, index) => (
                      <li key={index} className="pl-2">{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </>
          )}

          {recipe.notes && recipe.notes.length > 0 && (
            <>
              <Separator />
              <div>
                <h3 className="font-headline text-2xl mb-4 flex items-center gap-2"><NotebookText className="h-6 w-6"/> Notes</h3>
                <Alert>
                  <Star className="h-4 w-4" />
                  <AlertDescription>
                    <ul className="list-disc list-outside space-y-2 pl-4">
                      {recipe.notes.map((note, index) => (
                        <li key={index}>{note}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              </div>
            </>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
