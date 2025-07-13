import { MainLayout } from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function CoursesPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Course Management</CardTitle>
            <CardDescription>Manage the different types of courses offered.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Course management interface will be here.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
