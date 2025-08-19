
"use client";

import * as React from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChefHat,
  ClipboardList,
  ShoppingCart,
  PlusCircle
} from 'lucide-react';
import Link from 'next/link';

import { MainLayout } from '@/components/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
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
import { Button } from '@/components/ui/button';
import type { Recipe, StockItem } from '@/lib/types';
import { getRecipes } from '@/lib/firebase/recipes';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { toast } = useToast();
  const [recipeList, setRecipeList] = React.useState<Recipe[]>([]);
  const [recentRecipes, setRecentRecipes] = React.useState<Recipe[]>([]);
  const [lowStockItems, setLowStockItems] = React.useState<StockItem[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        const recipes = await getRecipes();
        setRecipeList(recipes);
        setRecentRecipes(recipes.slice(0, 2));
        // In a real app, low stock items would be fetched from a service
        setLowStockItems([]); 
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not load dashboard data.",
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, [toast]);

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </MainLayout>
    );
  }


  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Recipes
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{recipeList.length}</div>
              <p className="text-xs text-muted-foreground">
                Currently in the system
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Items Low on Stock
              </CardTitle>
              <AlertTriangle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline text-destructive">{lowStockItems.length}</div>
              <p className="text-xs text-muted-foreground">
                Check inventory now
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Demands</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">0</div>
              <p className="text-xs text-muted-foreground">
                No pending demands
              </p>
            </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Generate Shopping List
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-primary-foreground" />
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/purchasing/shopping-list">
                  Generate List
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="font-headline">Latest Recipes</CardTitle>
              <CardDescription>
                Discover the newest additions to our culinary collection.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              {recentRecipes.length === 0 ? (
                 <p className="text-muted-foreground col-span-2">No recent recipes. Add one to get started!</p>
              ) : (
                recentRecipes.map((recipe) => (
                    <div key={recipe.id} className="flex flex-col group border p-4 rounded-lg">
                    <div className="p-1">
                        <Badge variant="secondary" className="mt-4">{recipe.category.name}</Badge>
                        <h3 className="mt-2 font-headline text-lg font-semibold">{recipe.name}</h3>
                        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{recipe.description}</p>
                        <Button asChild variant="link" className="px-0 pt-2">
                        <Link href={`/recipes/${recipe.id}`}>View Recipe →</Link>
                        </Button>
                    </div>
                    </div>
                ))
              )}
            </CardContent>
             <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href="/recipes">
                 <PlusCircle className="mr-2 h-4 w-4" />
                 Add New Recipe
                </Link>
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Low Stock Items</CardTitle>
              <CardDescription>
                These items are below their reorder level.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ingredient</TableHead>
                    <TableHead className="text-right">Remaining</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockItems.length === 0 ? (
                    <TableRow>
                        <TableCell colSpan={2} className="text-center h-24 text-muted-foreground">
                            All items are well-stocked.
                        </TableCell>
                    </TableRow>
                  ) : (
                    lowStockItems.map((item) => (
                        <TableRow key={item.id}>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell className="text-right">
                            <span className="text-destructive font-bold">{item.stock}</span>/{item.reorderLevel} {item.uom}
                        </TableCell>
                        </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href="/warehousing/inventory">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Go to Inventory
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
