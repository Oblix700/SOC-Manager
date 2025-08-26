

import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  limit,
  getDoc,
  setDoc,
} from 'firebase/firestore';
import { db, auth, createUserWithEmailAndPassword, updateProfile } from './firebase';
import type { Enrollment, Personnel, Rank } from '../types';


const personnelCollection = collection(db, 'personnel');
const enrollmentsCollection = collection(db, 'enrollments');
const ranksCollection = collection(db, 'ranks');


export async function getPersonnel(): Promise<Personnel[]> {
  const q = query(personnelCollection, orderBy('surname'), orderBy('initials'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Personnel));
}

export async function findPersonnelByEmail(email: string): Promise<Personnel | null> {
    const q = query(personnelCollection, where("email", "==", email), limit(1));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
        return null;
    }
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Personnel;
}

export async function getPersonnelByUid(uid: string): Promise<Personnel | null> {
    const docRef = doc(db, 'personnel', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Personnel;
    }
    return null;
}


export async function getRanks(): Promise<Rank[]> {
    const q = query(ranksCollection, orderBy('order'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Rank));
}

export async function getEnrollments(): Promise<Enrollment[]> {
    const snapshot = await getDocs(enrollmentsCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Enrollment));
}


export async function addPersonnel(person: Omit<Personnel, 'id'>): Promise<Personnel> {
  // Check if email already exists in Firestore
  const existingPersonnel = await findPersonnelByEmail(person.email);
  if (existingPersonnel) {
    throw new Error("A personnel with this email address already exists.");
  }
  
  if (!person.password) {
    throw new Error("A password is required to create a new user.");
  }

  // Create user in Firebase Auth
  const userCredential = await createUserWithEmailAndPassword(auth, person.email, person.password);
  const user = userCredential.user;
  
  await updateProfile(user, {
      displayName: `${person.rank} ${person.initials} ${person.surname}`
  });

  // Now, save the personnel data to Firestore, but without the password
  const { password, ...personnelData } = person;
  // Use the Firebase Auth UID as the document ID for the personnel record
  const personDocRef = doc(db, 'personnel', user.uid);
  await setDoc(personDocRef, personnelData);
  
  return { id: user.uid, ...personnelData };
}

export async function updatePersonnel(id: string, person: Partial<Personnel>): Promise<void> {
  const personDoc = doc(db, 'personnel', id);
  // Never update the password in Firestore
  const { password, ...updateData } = person;
  await updateDoc(personDoc, updateData);
  // Note: Updating email/password in Firebase Auth would require a separate, more complex flow.
}

export async function deletePersonnel(id: string): Promise<void> {
  const personDoc = doc(db, 'personnel', id);
  // Note: This only deletes the Firestore record. For a full implementation,
  // you would also need to delete the user from Firebase Authentication,
  // which is a privileged operation typically handled by a backend function.
  await deleteDoc(personDoc);
}
