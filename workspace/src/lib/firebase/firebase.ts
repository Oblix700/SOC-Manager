
// Import the functions you need from the SDKs you need
import {initializeApp, getApp, getApps} from 'firebase/app';
import {getFirestore, collection, getDocs, limit, query} from 'firebase/firestore';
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

export async function checkFirebaseConnection() {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return { success: false, error: 'Firebase config is not set in .env file.' };
  }
  try {
    // Attempt to read a single document from a collection (e.g., 'ranks') to verify the connection and permissions.
    // We use a collection that should be public or readable by authenticated users.
    const q = query(collection(db, 'ranks'), limit(1));
    await getDocs(q);
    return { success: true, error: null };
  } catch (e: any) {
    console.error("Firebase connection check failed:", e);
    let errorMessage = "An unknown error occurred.";
    if (e.code === 'permission-denied') {
        errorMessage = "Permission denied. Check your Firestore security rules.";
    } else if (e.code === 'unauthenticated') {
        errorMessage = "Authentication failed. Check your API key and auth domain.";
    } else if (e.message.includes('Failed to fetch')) {
        errorMessage = "Network error or invalid project ID.";
    } else {
        errorMessage = e.message;
    }
    return { success: false, error: errorMessage };
  }
}

export {db};
