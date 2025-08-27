
// Import the functions you need from the SDKs you need
import {initializeApp, getApp, getApps} from 'firebase/app';
import {
    getFirestore,
    collection,
    getDocs,
    limit,
    query,
    doc,
    setDoc,
    getDoc,
    deleteDoc,
} from 'firebase/firestore';
import {
    getAuth,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut as firebaseSignOut,
    type User as FirebaseUser,
    createUserWithEmailAndPassword,
    updateProfile,
} from 'firebase/auth';

// Your web app's Firebase configuration is read from environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};


// Initialize Firebase
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Custom simplified user type
export interface AuthUser {
  uid: string;
  email: string | null;
  displayName: string | null;
}

const handleFirebaseError = (e: any) => {
    console.error("Firebase operation failed:", e);
    let errorMessage = "An unknown error occurred.";
    if (typeof e.code === 'string') {
        switch (e.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                errorMessage = "Invalid email or password.";
                break;
            case 'auth/invalid-email':
                errorMessage = "Please enter a valid email address.";
                break;
            case 'permission-denied':
                errorMessage = "Permission denied. Check your Firestore security rules.";
                break;
             case 'unauthenticated':
                errorMessage = "Authentication failed. Check your API key and auth domain.";
                break;
            default:
                 if (e.message) errorMessage = e.message;
                 break;
        }
    } else if (e.message?.includes('Failed to fetch')) {
        errorMessage = "Network error or invalid project ID.";
    } else if (!firebaseConfig.projectId) {
        errorMessage = "Firebase config is not set. Check your .env file.";
    }
    return { success: false, error: errorMessage };
}

// Authentication Functions
export async function signIn(email: string, password: string): Promise<AuthUser> {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const { uid, displayName } = userCredential.user;
        return { uid, email: userCredential.user.email, displayName };
    } catch (e) {
        const { error } = handleFirebaseError(e);
        throw new Error(error);
    }
}

export async function signOut() {
    try {
        await firebaseSignOut(auth);
    } catch(e) {
        const { error } = handleFirebaseError(e);
        throw new Error(error);
    }
}

export function onAuthUserChanged(callback: (user: FirebaseUser | null, claims: any) => void) {
    return onAuthStateChanged(auth, async (user) => {
        if (user) {
            const tokenResult = await user.getIdTokenResult();
            callback(user, tokenResult.claims);
        } else {
            callback(null, null);
        }
    });
}


// --- Test Functions ---
export async function writeTestDocument(userId: string) {
    if (!userId) return { success: false, error: 'User not authenticated.' };
    try {
        const testDocRef = doc(db, 'system-status-test', userId);
        await setDoc(testDocRef, { 
            message: 'Hello, Firestore!',
            timestamp: new Date().toISOString()
        });
        return { success: true, error: null };
    } catch (e) {
        return handleFirebaseError(e);
    }
}

export async function readTestDocument(userId: string) {
    if (!userId) return { success: false, error: 'User not authenticated.', data: null };
    try {
        const testDocRef = doc(db, 'system-status-test', userId);
        const docSnap = await getDoc(testDocRef);
        if (docSnap.exists()) {
            return { success: true, error: null, data: JSON.stringify(docSnap.data(), null, 2) };
        } else {
            return { success: false, error: "Test document not found. Please write data first.", data: null };
        }
    } catch (e) {
        return { success: false, error: e instanceof Error ? e.message : 'An unknown error occurred.', data: null };
    }
}

export async function deleteTestDocument(userId: string) {
    if (!userId) return { success: false, error: 'User not authenticated.' };
    try {
        const testDocRef = doc(db, 'system-status-test', userId);
        await deleteDoc(testDocRef);
        return { success: true, error: null };
    } catch(e) {
         return handleFirebaseError(e);
    }
}


export async function checkFirebaseConnection() {
  if (!firebaseConfig.projectId) {
    return { success: false, error: 'Firebase config is not set.'};
  }

  try {
    // A simple, unauthenticated read to check connectivity and config.
    // This will likely fail on security rules if they are restrictive,
    // but it's a good basic check that the project ID and API key are valid.
    const q = query(collection(db, 'system-status-test-public'), limit(1));
    await getDocs(q);
    return { success: true, error: null };
  } catch (e) {
    return handleFirebaseError(e);
  }
}

export {db, auth, createUserWithEmailAndPassword, updateProfile};
