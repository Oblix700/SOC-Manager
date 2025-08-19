
"use client";

import * as React from 'react';
import { checkFirebaseConnection } from '@/lib/firebase/firebase';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Loader2, Database } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type Status = 'checking' | 'connected' | 'error';

export function FirebaseStatus() {
  const [status, setStatus] = React.useState<Status>('checking');
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const verifyConnection = async () => {
      const { success, error } = await checkFirebaseConnection();
      if (success) {
        setStatus('connected');
      } else {
        setStatus('error');
        setError(error);
      }
    };

    verifyConnection();
  }, []);

  const StatusIndicator = {
    checking: { 
      icon: <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />, 
      label: "Connecting...",
      variant: "outline",
      tooltip: "Verifying connection to Firestore..."
    },
    connected: { 
      icon: <CheckCircle className="h-4 w-4 text-green-500" />, 
      label: "Connected",
      variant: "secondary",
      tooltip: "Successfully connected to Firestore."
    },
    error: { 
      icon: <XCircle className="h-4 w-4 text-destructive" />, 
      label: "Connection Failed",
      variant: "destructive",
      tooltip: error || "Failed to connect to Firestore. Check configuration and security rules."
    },
  }[status];

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="px-2">
            <Badge variant={StatusIndicator.variant as any} className="w-full flex justify-center items-center gap-2">
              <Database className="h-4 w-4" />
              <span>Firestore:</span>
              <span className="font-semibold">{StatusIndicator.label}</span>
              {StatusIndicator.icon}
            </Badge>
          </div>
        </TooltipTrigger>
        <TooltipContent side="top" align="center">
          <p>{StatusIndicator.tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
