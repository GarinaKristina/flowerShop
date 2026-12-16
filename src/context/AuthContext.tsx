import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { getAuth, onAuthStateChanged, type FirebaseAuthTypes } from '@react-native-firebase/auth';

import { UserProfile } from '../firebase/types';
import { getUserProfile } from '../firebase/database';
import { reportError, setCrashReportingUser } from '../utils/crashReporting';

type AuthContextType = {
  user: FirebaseAuthTypes.User | null;
  userProfile: UserProfile | null;
  loading: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(getAuth(), async firebaseUser => {
      setUser(firebaseUser);
      setCrashReportingUser(firebaseUser?.uid ?? null);

      if (firebaseUser) {
        try {
          const profile = await getUserProfile(firebaseUser.uid);
          setUserProfile(profile);
        } catch (error) {
          reportError(error, 'Loading the user profile failed');
          setUserProfile(null);
        }
      } else {
        setUserProfile(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return <AuthContext.Provider value={{ user, userProfile, loading }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth error');
  }

  return context;
}
