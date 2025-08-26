
'use server';

import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { categorizeRecipe } from '@/ai/flows/categorize-recipe-flow';

export interface CheckResult {
  success: boolean;
  message: string;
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
  const testId = 'system-status-check';
  const testDocRef = doc(db, 'system-status-test', testId);
  try {
    await setDoc(testDocRef, { timestamp: new Date().toISOString(), status: 'write_ok' });
    return { success: true, message: 'Successfully wrote a test document to Firestore.' };
  } catch (e: any) {
    return { success: false, message: `Firestore write failed. Reason: ${e.message}. This is often caused by Firestore Security Rules. Please check your database rules in the Firebase Console.` };
  }
};

const checkFirestoreRead = async (): Promise<CheckResult> => {
    const testId = 'system-status-check';
    const testDocRef = doc(db, 'system-status-test', testId);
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
  // Check if the Gemini API key is present in the environment variables.
  if (!process.env.GEMINI_API_KEY) {
      return {
          success: false,
          message: 'The GEMINI_API_KEY environment variable is not set. Please add it to your .env file.'
      };
  }

  try {
    const requestBody = {
        name: "Test Recipe",
        description: "A test to check AI connectivity.",
        categories: [{ id: "1", name: "Test Category" }]
    };
    
    // Directly invoke the AI flow
    const result = await categorizeRecipe(requestBody);

    if (result && result.categoryId) {
        return { success: true, message: `Successfully received a valid response from the Genkit AI service.` };
    }

    return { success: false, message: `Received an unexpected but successful response from the AI flow: ${JSON.stringify(result)}` };
  } catch (e: any) {
      // Provide a more helpful error message for common API key issues.
      let detailedMessage = e.message;
      if (e.message?.includes('API key not valid')) {
          detailedMessage = 'The provided GEMINI_API_KEY is not valid. Please check the key in your .env file.';
      }
      return { success: false, message: `Failed to execute AI flow. Reason: ${detailedMessage}` };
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
