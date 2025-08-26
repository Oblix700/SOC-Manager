
'use server';

import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import type { CheckResult } from './actions';

export async function checkFirestoreWrite(): Promise<CheckResult> {
  const testId = 'system-status-check';
  const testDocRef = doc(db, 'system-status-test', testId);
  try {
    await setDoc(testDocRef, { timestamp: new Date().toISOString(), status: 'write_ok' });
    return { success: true, message: 'Successfully wrote a test document to Firestore.' };
  } catch (e: any) {
    return { success: false, message: `Firestore write failed. Reason: ${e.message}. This is often caused by Firestore Security Rules. Please check your database rules in the Firebase Console.` };
  }
};

export async function checkFirestoreRead(): Promise<CheckResult> {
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
