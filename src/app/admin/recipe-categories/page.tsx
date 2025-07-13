import { MainLayout } from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function RecipeCategoriesPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Recipe Category Management</CardTitle>
            <CardDescription>Manage the categories for recipes.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Recipe category management interface will be here.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
