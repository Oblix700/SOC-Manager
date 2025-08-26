
"use client";

import * as React from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal, CheckCircle, XCircle, Loader2, Database, Send, FileText } from "lucide-react";
import { writeTestDocument, readTestDocument } from '@/lib/firebase/firebase';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/auth-context';

type Status = 'idle' | 'checking' | 'writing' | 'success' | 'error';

export default function TestSyncPage() {
    const [status, setStatus] = React.useState<Status>('idle');
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
    const [readData, setReadData] = React.useState<string | null>(null);
    const { toast } = useToast();
    const { user } = useAuth();

    const handleTestConnection = async () => {
        if (!user) {
            toast({ variant: 'destructive', title: 'Not Authenticated', description: 'You must be logged in to test the connection.' });
            return;
        }
        setStatus('checking');
        setErrorMessage(null);
        setReadData(null);
        const { success, error, data } = await readTestDocument(user.uid);
        if (success) {
            setStatus('success');
            setReadData(data);
        } else {
            setStatus('error');
            setErrorMessage(error);
        }
    };
    
    const handleWriteData = async () => {
        if (!user) {
            toast({ variant: 'destructive', title: 'Not Authenticated', description: 'You must be logged in to test the connection.' });
            return;
        }
        setStatus('writing');
        setErrorMessage(null);
        setReadData(null);
        const { success, error } = await writeTestDocument(user.uid);
        if (success) {
            setStatus('success');
            toast({
                title: "Write Successful",
                description: "Test data written to Firestore. Now try reading it back.",
            });
        } else {
            setStatus('error');
            setErrorMessage(error);
        }
    }

    const StatusAlert = () => {
        switch (status) {
            case 'success':
                return (
                    <Alert variant="default" className="border-green-500/50 text-green-700 dark:text-green-400">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <AlertTitle className="text-green-600 dark:text-green-500">Operation Successful!</AlertTitle>
                        <AlertDescription>
                            {readData ? (
                                <>
                                    <p>Successfully read data from Firestore:</p>
                                    <pre className="mt-2 w-full rounded-md bg-green-500/10 p-4 text-sm">
                                        {readData}
                                    </pre>
                                </>
                            ) : (
                                "The operation completed successfully."
                            )}
                        </AlertDescription>
                    </Alert>
                );
            case 'error':
                return (
                    <Alert variant="destructive">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>Operation Failed</AlertTitle>
                        <AlertDescription>
                           <p>The application could not complete the operation. See details below:</p>
                           <pre className="mt-2 w-full rounded-md bg-destructive/20 p-4 text-sm">
                                {errorMessage || "An unknown error occurred."}
                           </pre>
                           <p className="mt-2">Please check your project's `.env.local` file and your Firebase project's security rules.</p>
                        </AlertDescription>
                    </Alert>
                );
            case 'idle':
                 return (
                    <Alert>
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Ready to Test</AlertTitle>
                        <AlertDescription>
                           Use the buttons below to write and read data from your Firestore database to verify the connection.
                        </AlertDescription>
                    </Alert>
                );
            case 'checking':
                 return (
                    <Alert>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <AlertTitle>Reading Data...</AlertTitle>
                        <AlertDescription>
                           Attempting to read the test document from Firestore. Please wait.
                        </AlertDescription>
                    </Alert>
                );
             case 'writing':
                 return (
                    <Alert>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <AlertTitle>Writing Data...</AlertTitle>
                        <AlertDescription>
                           Attempting to write a test document to Firestore. Please wait.
                        </AlertDescription>
                    </Alert>
                );
            default:
                return null;
        }
    }


    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Firebase Sync Test</CardTitle>
                <CardDescription>
                    Use this tool to verify that your application is correctly configured and can communicate with your Firestore database by performing a real write and read operation.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <StatusAlert />
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
                 <Button onClick={handleWriteData} disabled={status === 'checking' || status === 'writing'} variant="outline">
                    {status === 'writing' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                    {status === 'writing' ? 'Writing...' : '1. Write Test Data'}
                </Button>
                <Button onClick={handleTestConnection} disabled={status === 'checking' || status === 'writing'}>
                    {status === 'checking' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
                    {status === 'checking' ? 'Reading...' : '2. Read Test Data'}
                </Button>
            </CardFooter>
        </Card>
    );
}
