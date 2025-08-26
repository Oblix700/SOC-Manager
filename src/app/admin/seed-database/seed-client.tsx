
"use client";

import * as React from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Loader2, Database } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { runSeed } from './actions';
import { ScrollArea } from '@/components/ui/scroll-area';

export function SeedClient() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [logs, setLogs] = React.useState<string[]>([]);
    const logsEndRef = React.useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [logs]);

    const handleSeed = async () => {
        setIsLoading(true);
        setLogs(['Starting database seed process...']);

        try {
            const stream = await runSeed();
            const reader = stream.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { value, done } = await reader.read();
                if (done) {
                    break;
                }
                const chunk = decoder.decode(value, { stream: true });
                setLogs(prev => [...prev, ...chunk.split('\n').filter(s => s.length > 0)]);
            }

            toast({
                title: "Database Seeding Complete",
                description: "The database has been populated with the initial data.",
            });
        } catch (error) {
            console.error("Seeding failed:", error);
            const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
            setLogs(prev => [...prev, `ERROR: ${errorMessage}`]);
            toast({
                variant: "destructive",
                title: "Seeding Failed",
                description: "An error occurred while seeding the database.",
            });
        } finally {
            setIsLoading(false);
            setLogs(prev => [...prev, '...process finished.']);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Seed Database</CardTitle>
                <CardDescription>
                    Populate your Firestore database with the initial set of data. This operation is safe to run multiple times.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Heads up!</AlertTitle>
                    <AlertDescription>
                        Clicking the button below will add a large amount of data to your database. This process might take a minute or two to complete. Check the logs for progress.
                    </AlertDescription>
                </Alert>

                <div className="mt-4">
                    <h3 className="text-sm font-semibold mb-2">Seeding Logs:</h3>
                    <ScrollArea className="h-64 w-full rounded-md border bg-muted p-4">
                        <pre className="text-xs whitespace-pre-wrap font-mono">
                            {logs.join('\n')}
                        </pre>
                        <div ref={logsEndRef} />
                    </ScrollArea>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleSeed} disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isLoading ? 'Seeding...' : <><Database className="mr-2 h-4 w-4" /> Start Seeding</>}
                </Button>
            </CardFooter>
        </Card>
    );
}
