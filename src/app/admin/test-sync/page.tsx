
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
import { Terminal, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { checkFirebaseConnection } from '@/lib/firebase/firebase';

type Status = 'idle' | 'checking' | 'success' | 'error';

export default function TestSyncPage() {
    const [status, setStatus] = React.useState<Status>('idle');
    const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

    const handleTestConnection = async () => {
        setStatus('checking');
        setErrorMessage(null);
        const { success, error } = await checkFirebaseConnection();
        if (success) {
            setStatus('success');
        } else {
            setStatus('error');
            setErrorMessage(error);
        }
    };

    const StatusAlert = () => {
        switch (status) {
            case 'success':
                return (
                    <Alert>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <AlertTitle className="text-green-600">Connection Successful!</AlertTitle>
                        <AlertDescription>
                            Your app is successfully connected to the Firestore database.
                        </AlertDescription>
                    </Alert>
                );
            case 'error':
                return (
                    <Alert variant="destructive">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>Connection Failed</AlertTitle>
                        <AlertDescription>
                           <p>The application could not connect to the Firestore database. See details below:</p>
                           <pre className="mt-2 w-full rounded-md bg-destructive/20 p-4 text-sm">
                                {errorMessage || "An unknown error occurred."}
                           </pre>
                           <p className="mt-2">Please check your project's `.env` file and your Firebase project's security rules.</p>
                        </AlertDescription>
                    </Alert>
                );
            case 'idle':
                 return (
                    <Alert>
                        <Terminal className="h-4 w-4" />
                        <AlertTitle>Ready to Test</AlertTitle>
                        <AlertDescription>
                           Click the button below to verify the connection to your Firebase project.
                        </AlertDescription>
                    </Alert>
                );
            case 'checking':
                 return (
                    <Alert>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <AlertTitle>Checking Connection...</AlertTitle>
                        <AlertDescription>
                           Attempting to connect to Firestore. Please wait.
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
                    Use this tool to verify that your application is correctly configured and can communicate with your Firestore database.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <StatusAlert />
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button onClick={handleTestConnection} disabled={status === 'checking'}>
                    {status === 'checking' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    {status === 'checking' ? 'Testing...' : 'Test Connection'}
                </Button>
            </CardFooter>
        </Card>
    );
}
