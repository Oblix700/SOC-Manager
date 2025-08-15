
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
                    <CardTitle>Saved Requirements</CardTitle>
                    <CardDescription>
                        View and manage previously generated requirement lists. This page is under construction.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>A list of saved requirements will be displayed here.</p>
                </CardContent>
            </Card>
        </MainLayout>
    );
}
