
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
                    <CardTitle>Generate Shopping List</CardTitle>
                    <CardDescription>
                        This page is under construction.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Functionality to generate shopping lists will be built here.</p>
                </CardContent>
            </Card>
        </MainLayout>
    );
}
