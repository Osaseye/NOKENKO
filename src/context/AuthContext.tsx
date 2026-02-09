// Authentication context for managing user state

import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { onAuthStateChanged, signOut as firebaseSignOut, deleteUser } from 'firebase/auth';
import { auth } from '@/services/firebase';
import type { UserRole, UserProfile } from '@/types/schema';
import { getUserProfile } from '@/services/db/userService';

interface AuthContextType {
  currentUser: UserProfile | any | null; 
  userRole: UserRole | null;
  loading: boolean;
  signOut: () => Promise<void>;
  logout: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<UserProfile | any | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Fetch additional profile data from Firestore
          const profile = await getUserProfile(user.uid);
          
          if (profile) {
            setCurrentUser(profile);
            setUserRole(profile.role);
          } else {
             // Fallback: e.g. newly created user, profile might be writing async
             // Or user is just authenticated but has no profile yet
             console.log("No profile found for user:", user.uid);
             setCurrentUser({ 
                 uid: user.uid, 
                 email: user.email, 
                 displayName: user.displayName,
                 role: 'citizen' // default fallback
             });
             setUserRole('citizen');
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
        setUserRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signOut = async () => {
    await firebaseSignOut(auth);
    setCurrentUser(null);
    setUserRole(null);
  };

  const deleteAccount = async () => {
    if (auth.currentUser) {
      await deleteUser(auth.currentUser);
      setCurrentUser(null);
      setUserRole(null);
    }
  };

  const value = {
    currentUser,
    userRole,
    loading,
    signOut,
    logout: signOut,
    deleteAccount
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
