
'use server';

import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import { ai } from '@/ai/genkit';
import { generate } from 'genkit';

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
  const testDocRef = doc(db, 'system-status-test', 'write-test');
  try {
    await setDoc(testDocRef, { timestamp: new Date().toISOString(), status: 'write_ok' });
    return { success: true, message: 'Successfully wrote a test document to Firestore.' };
  } catch (e: any) {
    return { success: false, message: `Firestore write failed. Reason: ${e.message}. This is often caused by Firestore Security Rules. Please check your database rules in the Firebase Console.` };
  }
};

const checkFirestoreRead = async (): Promise<CheckResult> => {
    const testDocRef = doc(db, 'system-status-test', 'write-test');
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

const checkAiModel = async (): Promise<CheckResult> => {
    try {
        const { text } = await generate({
            model: ai.model,
            prompt: 'Is the API working? Respond with only the word "Yes".',
            config: {
                temperature: 0,
            }
        });
        if (text().trim().toLowerCase() === 'yes') {
            return { success: true, message: 'Successfully received a valid response from the AI model.' };
        }
        return { success: false, message: `Received an unexpected response from the AI model: ${text()}` };
    } catch (e: any) {
        return { success: false, message: `Failed to communicate with the AI model. Reason: ${e.message}` };
    }
};

const checkFunctions: Record<string, () => Promise<CheckResult>> = {
  firebaseConfig: checkFirebaseConfig,
  firestoreWrite: checkFirestoreWrite,
  firestoreRead: checkFirestoreRead,
  aiModel: checkAiModel,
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
