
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
import { Terminal, Copy } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function SeedDatabasePage() {
    const { toast } = useToast();
    const command = "npm run db:seed";

    const handleCopy = () => {
        navigator.clipboard.writeText(command);
        toast({
            title: "Command Copied",
            description: "The command has been copied to your clipboard.",
        });
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Seed Database</CardTitle>
                <CardDescription>
                    Populate your Firestore database with the initial set of data, including recipes, categories, and course types.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>How to Seed Your Database</AlertTitle>
                    <AlertDescription>
                       <p className="mb-2">To prevent the large data file from slowing down the application, seeding is now done via a command line script. Please follow the steps below:</p>
                        <ol className="list-decimal list-inside space-y-2">
                           <li>Open the <strong>Terminal</strong> panel at the bottom of the Firebase Studio window.</li>
                           <li>Click the button below to copy the seed command.</li>
                           <li>Paste the command into the terminal and press Enter.</li>
                           <li>Wait for the process to complete. You will see log messages as data is added.</li>
                        </ol>
                    </AlertDescription>
                </Alert>

                <div className="flex items-center space-x-2 p-4 bg-muted rounded-md">
                    <code className="text-sm font-mono flex-1">$ {command}</code>
                    <Button variant="outline" size="icon" onClick={handleCopy}>
                        <Copy className="h-4 w-4" />
                        <span className="sr-only">Copy Command</span>
                    </Button>
                </div>
            </CardContent>
            <CardFooter>
                 <p className="text-xs text-muted-foreground">
                    Note: Running this command will first delete all existing recipes to ensure a clean slate before adding the new ones.
                 </p>
            </CardFooter>
        </Card>
    );
}

    
