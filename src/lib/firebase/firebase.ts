
// Import the functions you need from the SDKs you need
import {initializeApp, getApp, getApps} from 'firebase/app';
import {getFirestore, collection, getDocs, limit, query, doc, setDoc, getDoc} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

const handleFirebaseError = (e: any) => {
    console.error("Firebase operation failed:", e);
    let errorMessage = "An unknown error occurred.";
    if (e.code === 'permission-denied') {
        errorMessage = "Permission denied. Check your Firestore security rules.";
    } else if (e.code === 'unauthenticated') {
        errorMessage = "Authentication failed. Check your API key and auth domain.";
    } else if (e.message.includes('Failed to fetch')) {
        errorMessage = "Network error or invalid project ID.";
    } else if (!firebaseConfig.projectId) {
        errorMessage = "Firebase config is not set. Check your .env.local file and ensure it is loaded correctly.";
    }
    else {
        errorMessage = e.message;
    }
    return { success: false, error: errorMessage };
}

export async function writeTestDocument() {
    try {
        const testDocRef = doc(db, 'test', 'sync-test');
        await setDoc(testDocRef, { 
            message: 'Hello, Firestore!',
            timestamp: new Date().toISOString()
        });
        return { success: true, error: null };
    } catch (e) {
        return handleFirebaseError(e);
    }
}

export async function readTestDocument() {
    try {
        const testDocRef = doc(db, 'test', 'sync-test');
        const docSnap = await getDoc(testDocRef);
        if (docSnap.exists()) {
            return { success: true, error: null, data: JSON.stringify(docSnap.data(), null, 2) };
        } else {
            return { success: false, error: "Test document not found. Please write data first.", data: null };
        }
    } catch (e) {
        return handleFirebaseError(e);
    }
}


export async function checkFirebaseConnection() {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return { success: false, error: 'Firebase config is not set in .env.local file.', data: null };
  }
  return readTestDocument();
}

export {db};
