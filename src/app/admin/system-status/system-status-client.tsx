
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
import { Loader2, CheckCircle, XCircle, Play, ShieldQuestion, FileKey, Database, BrainCircuit } from 'lucide-react';
import { performSystemChecks, type CheckResult } from './actions';

type Status = 'idle' | 'running' | 'success' | 'error';

interface CheckState {
  id: string;
  label: string;
  status: Status;
  message: string | null;
  run: () => Promise<CheckResult>;
}

const initialChecks: Omit<CheckState, 'run'>[] = [
  { id: 'firebaseConfig', label: 'Firebase Environment Config', status: 'idle', message: null },
  { id: 'firestoreWrite', label: 'Firestore Write Access', status: 'idle', message: null },
  { id: 'firestoreRead', label: 'Firestore Read Access', status: 'idle', message: null },
  { id: 'aiModel', label: 'Generative AI Model Access', status: 'idle', message: null },
];


export function SystemStatusClient() {
  const [checks, setChecks] = React.useState<CheckState[]>(() =>
    initialChecks.map(check => ({ ...check, run: () => performSystemChecks(check.id as keyof typeof initialChecks) }))
  );
  const [isRunninngAll, setIsRunningAll] = React.useState(false);
  const [overallStatus, setOverallStatus] = React.useState<Status>('idle');

  const runAllChecks = async () => {
    setIsRunningAll(true);
    setOverallStatus('running');
    let allChecksPassed = true;

    // Reset all statuses to idle before running
    setChecks(prev => prev.map(c => ({ ...c, status: 'idle', message: null })));
    
    // Create a map of check functions to call
    const checkFunctions = await performSystemChecks();

    for (const check of initialChecks) {
        setChecks(prev => prev.map(c => c.id === check.id ? { ...c, status: 'running' } : c));
        
        // @ts-ignore
        const result = await checkFunctions[check.id]();

        setChecks(prev => prev.map(c => c.id === check.id ? { ...c, status: result.success ? 'success' : 'error', message: result.message } : c));
        
        if (!result.success) {
            allChecksPassed = false;
            break; // Stop on first failure
        }
    }

    setOverallStatus(allChecksPassed ? 'success' : 'error');
    setIsRunningAll(false);
  };
  
  const getIconForStatus = (status: Status) => {
    switch (status) {
        case 'running': return <Loader2 className="h-5 w-5 animate-spin text-blue-500" />;
        case 'success': return <CheckCircle className="h-5 w-5 text-green-500" />;
        case 'error': return <XCircle className="h-5 w-5 text-red-500" />;
        case 'idle':
        default:
            return <ShieldQuestion className="h-5 w-5 text-muted-foreground" />;
    }
  };
  
  const getIconForItem = (id: string) => {
      switch(id) {
          case 'firebaseConfig': return <FileKey className="h-5 w-5 mr-3" />;
          case 'firestoreWrite': return <Database className="h-5 w-5 mr-3" />;
          case 'firestoreRead': return <Database className="h-5 w-5 mr-3" />;
          case 'aiModel': return <BrainCircuit className="h-5 w-5 mr-3" />;
          default: return <ShieldQuestion className="h-5 w-5 mr-3" />;
      }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Status Check</CardTitle>
        <CardDescription>
          Run these diagnostic checks to verify that all systems are configured and operating correctly. This is the best way to debug publishing or connection issues.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {checks.map(check => (
            <div key={check.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        {getIconForItem(check.id)}
                        <span className="font-medium">{check.label}</span>
                    </div>
                    {getIconForStatus(check.status)}
                </div>
                {check.message && (
                    <Alert className={`mt-3 ${check.status === 'error' ? 'border-red-500/50 text-red-700' : ''}`}>
                         <AlertDescription>
                            <pre className="text-xs whitespace-pre-wrap font-mono">{check.message}</pre>
                         </AlertDescription>
                    </Alert>
                )}
            </div>
        ))}
      </CardContent>
      <CardFooter className="flex-col items-start gap-4">
        <Button onClick={runAllChecks} disabled={isRunninngAll}>
          {isRunninngAll ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
          {isRunninngAll ? 'Running Checks...' : 'Run All Checks'}
        </Button>
        {overallStatus === 'error' && (
            <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Check Failed</AlertTitle>
                <AlertDescription>
                    At least one system check failed. The error message above contains important clues. Common causes include incorrect API keys in your .env file or restrictive Firestore security rules.
                </AlertDescription>
            </Alert>
        )}
        {overallStatus === 'success' && (
             <Alert variant="default" className="border-green-500/50 text-green-700">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <AlertTitle>All Systems Operational</AlertTitle>
                <AlertDescription>
                    All system checks passed successfully. Your application is correctly configured to communicate with all required services.
                </AlertDescription>
            </Alert>
        )}
      </CardFooter>
    </Card>
  );
}
