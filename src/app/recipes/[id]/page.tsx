
import { MainLayout } from '@/components/main-layout';
import { allRecipes } from '@/lib/data';
import Image from 'next/image';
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
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RecipePage({ params }: { params: { id: string } }) {
  const recipe = allRecipes.find((r) => r.id === params.id);

  if (!recipe) {
    notFound();
  }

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
              <div className="w-full md:w-1/3">
                <Image
                  src={recipe.imageUrl}
                  alt={recipe.name}
                  width={400}
                  height={250}
                  className="rounded-lg object-cover aspect-[16/10]"
                  data-ai-hint="food photography"
                />
              </div>
              <div className="w-full md:w-2/3">
                <Badge variant="secondary">{recipe.category}</Badge>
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
                  <TableHead>Ingredient</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Unit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recipe.ingredients.map((ingredient) => (
                  <TableRow key={ingredient.id}>
                    <TableCell className="font-medium">{ingredient.name}</TableCell>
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
