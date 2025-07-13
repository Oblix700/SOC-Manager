import { MainLayout } from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function UomPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Unit of Measure Management</CardTitle>
            <CardDescription>Add, edit, or delete units of measure.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>UOM management interface will be here.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
