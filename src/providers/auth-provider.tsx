import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { User, onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';

import { auth } from '@/config/firebase';
import { env } from '@/config/env';
import { apiRequest } from '@/services/api-client';

type AuthContextValue = {
  user: User | null;
  isInitializing: boolean;
  needsOnboarding: boolean | null;
  profileError: string | null;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

async function ensureBackendSession(user: User) {
  const idToken = await user.getIdToken();
  const response = await fetch(`${env.apiUrl}/api/auth/session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  if (!response.ok) {
    throw new Error('Could not initialize your Holla account');
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [needsOnboarding, setNeedsOnboarding] = useState<boolean | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const refreshProfile = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      setNeedsOnboarding(null);
      setProfileError(null);
      return;
    }

    try {
      await ensureBackendSession(currentUser);
      const profile = await apiRequest<{ persona: unknown | null }>('/api/user/me', {
        authenticated: true,
      });
      setNeedsOnboarding(profile.persona == null);
      setProfileError(null);
    } catch (error) {
      setProfileError(error instanceof Error ? error.message : 'Could not load your Holla profile');
      throw error;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setNeedsOnboarding(null);
      setProfileError(null);

      if (nextUser) {
        try {
          await refreshProfile();
        } catch (error) {
          console.warn(
            'Holla profile/session initialization failed:',
            error instanceof Error ? error.message : 'Unknown error',
          );
        }
      }
      setIsInitializing(false);
    });

    return unsubscribe;
  }, []);

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  const value = useMemo(
    () => ({ user, isInitializing, needsOnboarding, profileError, refreshProfile, signOut }),
    [user, isInitializing, needsOnboarding, profileError],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

