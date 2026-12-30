import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../firebase';
import { DEFAULT_ACADEMY_CONTENT } from '../data/defaultContent';
import { checkIsAdminUser, fetchAcademyContent } from '../services/academyService';
import type { AcademyContent } from '../types/academy';

interface AcademyContextValue {
  content: AcademyContent;
  loadingContent: boolean;
  refreshContent: () => Promise<void>;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

export function AcademyProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<AcademyContent>(DEFAULT_ACADEMY_CONTENT);
  const [loadingContent, setLoadingContent] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const refreshContent = useCallback(async () => {
    setLoadingContent(true);
    try {
      const next = await fetchAcademyContent();
      setContent(next);
    } finally {
      setLoadingContent(false);
    }
  }, []);

  useEffect(() => {
    void refreshContent();
  }, [refreshContent]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        const adminOk = await checkIsAdminUser(
          nextUser.uid,
          nextUser.email,
          Boolean(nextUser.emailVerified)
        );
        setIsAdmin(adminOk);
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  return (
    <AcademyContext.Provider
      value={{ content, loadingContent, refreshContent, user, authReady, isAdmin }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}
