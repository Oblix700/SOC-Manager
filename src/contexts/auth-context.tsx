
"use client";

import * as React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { signIn, signOut, type AuthUser, onAuthUserChanged } from '@/lib/firebase/firebase';
import { Loader2 } from 'lucide-react';
import type { Personnel, Rank } from '@/lib/types';
import { getPersonnel, getRanks, findPersonnelByEmail } from '@/lib/firebase/personnel';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';

interface AuthContextType {
  user: AuthUser | null;
  personnel: Personnel | null;
  ranks: Rank[];
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  continueAsGuest: () => void;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [personnel, setPersonnel] = React.useState<Personnel | null>(null);
  const [ranks, setRanks] = React.useState<Rank[]>([]);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();
  const pathname = usePathname();

  React.useEffect(() => {
    const unsubscribe = onAuthUserChanged(async (authUser, userClaims) => {
        if (sessionStorage.getItem('isGuest') === 'true') {
            setLoading(false);
            return;
        }

        if (authUser) {
            try {
                // Fetch personnel record using the auth UID as the document ID
                const personnelDocRef = doc(db, 'personnel', authUser.uid);
                const personnelDoc = await getDoc(personnelDocRef);
                
                const allRanks = await getRanks();
                setRanks(allRanks);

                setUser({
                    uid: authUser.uid,
                    email: authUser.email,
                    displayName: authUser.displayName,
                });

                if (personnelDoc.exists()) {
                    setPersonnel({ id: personnelDoc.id, ...personnelDoc.data() } as Personnel);
                } else {
                    // This can happen if the personnel record creation failed or was deleted.
                    // We can try to find them by email as a fallback.
                    const fallbackPersonnel = await findPersonnelByEmail(authUser.email!);
                    if (fallbackPersonnel) {
                        setPersonnel(fallbackPersonnel);
                    } else {
                        console.warn(`No personnel record found for user ${authUser.uid}`);
                        setPersonnel(null);
                    }
                }

            } catch (error) {
                console.error("Error fetching user data:", error);
                await signOut();
                setUser(null);
                setPersonnel(null);
            }
        } else {
            setUser(null);
            setPersonnel(null);
        }
        setLoading(false);
    });

    if (sessionStorage.getItem('isGuest') === 'true') {
        continueAsGuest();
    }

    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    const isGuest = sessionStorage.getItem('isGuest') === 'true';
    if (loading) return;

    if (!user && !isGuest && pathname !== '/login') {
      router.push('/login');
    }
    
    if ((user || isGuest) && pathname === '/login') {
      router.push('/');
    }
  }, [loading, user, pathname, router]);


  const login = async (email: string, password: string) => {
    await signIn(email, password);
    // The onAuthUserChanged listener will handle setting user state
  };
  
  const continueAsGuest = () => {
    const guestUser: AuthUser = { uid: 'guest', email: 'guest@example.com', displayName: 'Guest User' };
    const guestPersonnel: Personnel = {
      id: 'guest',
      forceNumber: '0000',
      rank: 'Guest',
      initials: 'G',
      surname: 'User',
      email: 'guest@example.com',
      role: 'Student',
    };
    setUser(guestUser);
    setPersonnel(guestPersonnel);
    sessionStorage.setItem('isGuest', 'true');
    setLoading(false);
  };


  const logout = async () => {
    if (sessionStorage.getItem('isGuest') === 'true') {
        sessionStorage.removeItem('isGuest');
    } else {
        await signOut();
    }
    setUser(null);
    setPersonnel(null);
    router.push('/login');
  };

  const value = { user, personnel, ranks, loading, login, continueAsGuest, logout };
  
  if (loading && pathname !== '/login') {
      return (
          <div className="flex h-screen w-screen items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin" />
          </div>
      )
  }
  
  const isGuest = sessionStorage.getItem('isGuest') === 'true';
  if (!user && !isGuest && pathname !== '/login') {
      return null;
  }
  
  if ((user || isGuest) && pathname === '/login') {
      return null;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
