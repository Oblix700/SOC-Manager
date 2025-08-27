
'use client';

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from "@/hooks/use-toast";
import { Loader2, DownloadCloud } from 'lucide-react';
import { importRecipesForCourse } from './actions';
import type { CourseType } from '@/lib/types';


export function ImportClient({ courseTypes }: { courseTypes: CourseType[] }) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = React.useState(false);
    const [logs, setLogs] = React.useState<string[]>([]);
    const [selectedCourse, setSelectedCourse] = React.useState<string>('');
    const logsEndRef = React.useRef<HTMLDivElement>(null);
    
    const scrollToBottom = () => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    React.useEffect(() => {
        scrollToBottom();
    }, [logs]);

    const handleImport = async () => {
        if (!selectedCourse) {
            toast({
                variant: 'destructive',
                title: 'No Course Selected',
                description: 'Please select a course to import recipes for.',
            });
            return;
        }

        setIsLoading(true);
        setLogs([`Requesting import for course: "${selectedCourse}"...`]);

        try {
            const stream = await importRecipesForCourse(selectedCourse);
            const reader = stream.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                
                const chunk = decoder.decode(value, { stream: true });
                setLogs(prev => [...prev, ...chunk.split('\n').filter(s => s.length > 0)]);
            }

            toast({
                title: 'Import Complete',
                description: `Finished importing recipes for ${selectedCourse}.`,
            });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
            setLogs(prev => [...prev, `\nERROR: ${errorMessage}`]);
            toast({
                variant: 'destructive',
                title: 'Import Failed',
                description: 'An error occurred during the import process. Check the logs for details.',
            });
        } finally {
            setIsLoading(false);
            setLogs(prev => [...prev, '...process finished.']);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recipe Importer</CardTitle>
                <CardDescription>
                    This tool imports recipes from the project's built-in data file (`scripts/seed-data.json`). Select a course to load all of its associated recipes. This will delete any existing recipes for that course to prevent duplicates.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                     <label htmlFor="course-select" className="text-sm font-medium mb-2 block">
                        Course to Import
                     </label>
                    <Select onValueChange={setSelectedCourse} value={selectedCourse}>
                        <SelectTrigger id="course-select">
                            <SelectValue placeholder="Select a course..." />
                        </SelectTrigger>
                        <SelectContent>
                            {courseTypes.sort((a, b) => a.order - b.order).map(course => (
                                <SelectItem key={course.id} value={course.name}>{course.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div>
                    <h3 className="text-sm font-semibold mb-2">Import Logs:</h3>
                    <ScrollArea className="h-64 w-full rounded-md border bg-muted p-4">
                        <pre className="text-xs whitespace-pre-wrap font-mono">
                            {logs.join('\n')}
                        </pre>
                        <div ref={logsEndRef} />
                    </ScrollArea>
                </div>
            </CardContent>
            <CardFooter>
                <Button onClick={handleImport} disabled={isLoading || !selectedCourse}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <DownloadCloud className="mr-2 h-4 w-4" />}
                    {isLoading ? 'Importing...' : 'Start Import'}
                </Button>
            </CardFooter>
        </Card>
    )
}
