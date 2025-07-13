import { MainLayout } from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function IngredientCategoriesPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Ingredient Category Management</CardTitle>
            <CardDescription>Manage the categories for ingredients.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Ingredient category management interface will be here.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
