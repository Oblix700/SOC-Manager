import { MainLayout } from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function PersonnelPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Personnel Management</CardTitle>
            <CardDescription>Manage all personnel in the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Personnel management interface will be here.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
