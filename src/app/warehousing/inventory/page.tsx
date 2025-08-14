
import { MainLayout } from '@/components/main-layout';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

export default function Page() {
    return (
        <MainLayout>
            <Card>
                <CardHeader>
                    <CardTitle>Stock System</CardTitle>
                    <CardDescription>
                        This page is under construction.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>The main inventory and stock management system will be built here.</p>
                </CardContent>
            </Card>
        </MainLayout>
    );
}
