
import {
  AlertTriangle,
  BookOpen,
  ChefHat,
  ClipboardList,
  ShoppingCart,
  PlusCircle
} from 'lucide-react';
import Link from 'next/link';
import Image from "next/image";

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
import { Separator } from '@/components/ui/separator';
import { lowStockItems, recentRecipes } from '@/lib/data';

export default function Dashboard() {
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
              <div className="text-2xl font-bold font-headline">124</div>
              <p className="text-xs text-muted-foreground">
                +2 from last week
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
              <div className="text-2xl font-bold font-headline">3</div>
              <p className="text-xs text-muted-foreground">
                From 2 different kitchens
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
                <Link href="/shopping-list">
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
              {recentRecipes.map((recipe) => (
                <div key={recipe.id} className="flex flex-col group">
                  <div className="overflow-hidden rounded-lg">
                    <Image
                      src={recipe.imageUrl}
                      alt={recipe.name}
                      width={400}
                      height={250}
                      className="aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint="food photography"
                    />
                  </div>
                  <div className="p-1">
                    <Badge variant="secondary" className="mt-4">{recipe.category.name}</Badge>
                    <h3 className="mt-2 font-headline text-lg font-semibold">{recipe.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{recipe.description}</p>
                    <Button asChild variant="link" className="px-0 pt-2">
                      <Link href={`/recipes/${recipe.id}`}>View Recipe →</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
             <CardFooter>
              <Button variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Recipe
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
                  {lowStockItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="text-right">
                        <span className="text-destructive font-bold">{item.stock}</span>/{item.reorderLevel} {item.uom}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Go to Inventory
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
