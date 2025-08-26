
'use server';

import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { headers } from 'next/headers';
import { getAuth } from 'firebase-admin/auth';
import { adminApp } from '@/lib/firebase/firebase-admin';

export interface CheckResult {
  success: boolean;
  message: string;
}

// This helper function is a placeholder for getting the current user's UID on the server.
// In a real app with server-side auth state management, this would be more direct.
async function getCurrentUserId(): Promise<string | null> {
    // This is a simplified example. In a real app, you'd get the user from the session.
    // For this check, we assume an admin is running it and can provide their UID
    // For now, we will simulate this for the purpose of the check. A more robust
    // solution would involve session management.
    try {
        // A placeholder UID for the purpose of creating a unique document path.
        // In a real app, this should be the actual authenticated user's UID.
        return 'system-status-check-user';
    } catch (e) {
        return null;
    }
}


const checkFirebaseConfig = async (): Promise<CheckResult> => {
  const requiredVars = [
    'NEXT_PUBLIC_FIREBASE_API_KEY',
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  ];
  const missingVars = requiredVars.filter(v => !process.env[v]);

  if (missingVars.length > 0) {
    return {
      success: false,
      message: `The following required environment variables are missing in your .env file: ${missingVars.join(', ')}. Please ensure they are set correctly.`,
    };
  }
  return {
    success: true,
    message: `Firebase config variables found for project: ${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}`,
  };
};

const checkFirestoreWrite = async (): Promise<CheckResult> => {
  const userId = await getCurrentUserId();
  if (!userId) return { success: false, message: 'Could not determine user for test.' };
  
  const testDocRef = doc(db, 'system-status-test', userId);
  try {
    await setDoc(testDocRef, { timestamp: new Date().toISOString(), status: 'write_ok' });
    return { success: true, message: 'Successfully wrote a test document to Firestore.' };
  } catch (e: any) {
    return { success: false, message: `Firestore write failed. Reason: ${e.message}. This is often caused by Firestore Security Rules. Please check your database rules in the Firebase Console.` };
  }
};

const checkFirestoreRead = async (): Promise<CheckResult> => {
    const userId = await getCurrentUserId();
    if (!userId) return { success: false, message: 'Could not determine user for test.' };
    
    const testDocRef = doc(db, 'system-status-test', userId);
    try {
        const docSnap = await getDoc(testDocRef);
        if (docSnap.exists()) {
            // Cleanup the doc after successful read
            await deleteDoc(testDocRef);
            return { success: true, message: 'Successfully read and cleaned up the test document.' };
        }
        return { success: false, message: 'Firestore read failed: Test document not found. This might indicate a problem with write consistency or permissions.' };
    } catch (e: any) {
        return { success: false, message: `Firestore read failed. Reason: ${e.message}. This is often caused by Firestore Security Rules.` };
    }
};

const checkAiService = async (): Promise<CheckResult> => {
  try {
    const headersList = headers();
    const host = headersList.get('host') || 'localhost:3000';
    const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http';
    const apiUrl = `${protocol}://${host}/api/genkit/categorizeRecipeFlow`;

    const requestBody = {
      input: {
        name: "Test Recipe",
        description: "A test to check AI connectivity.",
        categories: [{ id: "1", name: "Test Category" }]
      }
    };

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        return {
            success: false,
            message: `Failed to communicate with AI service at ${apiUrl}. Status: ${response.status}. Body: ${errorBody}`
        };
    }
    
    const result = await response.json();

    if (result && result.output && result.output.categoryId) {
        return { success: true, message: `Successfully received a valid response from the AI service endpoint at ${apiUrl}.` };
    }

    return { success: false, message: `Received an unexpected but successful response from the AI flow: ${JSON.stringify(result)}` };
  } catch (e: any) {
      return { success: false, message: `Failed to execute AI flow. Reason: ${e.message}` };
  }
};

const checkFunctions: Record<string, () => Promise<CheckResult>> = {
  firebaseConfig: checkFirebaseConfig,
  firestoreWrite: checkFirestoreWrite,
  firestoreRead: checkFirestoreRead,
  aiModel: checkAiService,
};

export type CheckId = keyof typeof checkFunctions;

export async function performSystemCheck(checkId: CheckId): Promise<CheckResult> {
    const checkToRun = checkFunctions[checkId];
    if (checkToRun) {
        return await checkToRun();
    }
    return {
        success: false,
        message: `Unknown check ID: ${checkId}`
    };
}
