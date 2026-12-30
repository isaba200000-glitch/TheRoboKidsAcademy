import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { auth, isAllowedAdminEmail } from '../firebase';
import { DEFAULT_ACADEMY_CONTENT } from '../data/defaultContent';
import { fetchAcademyContent } from '../services/academyService';
import type { AcademyContent } from '../types/academy';

interface AcademyContextValue {
  content: AcademyContent;
  loadingContent: boolean;
  refreshContent: () => Promise<void>;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authDeniedMessage: string;
  clearAuthDeniedMessage: () => void;
}

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

export function AcademyProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<AcademyContent>(DEFAULT_ACADEMY_CONTENT);
  const [loadingContent, setLoadingContent] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authDeniedMessage, setAuthDeniedMessage] = useState('');

  const clearAuthDeniedMessage = useCallback(() => {
    setAuthDeniedMessage('');
  }, []);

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
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setIsAdmin(false);
      if (!nextUser) {
        setUser(null);
        setAuthReady(true);
        return;
      }

      const allowed = isAllowedAdminEmail(nextUser.email, Boolean(nextUser.emailVerified));
      if (!allowed) {
        setUser(null);
        setIsAdmin(false);
        setAuthDeniedMessage(
          'Access denied. Only an authorised Robo Kids Academy Gmail account can access the administrator login.'
        );
        setAuthReady(true);
        void signOut(auth).catch(() => undefined);
        return;
      }

      setAuthDeniedMessage('');
      setUser(nextUser);
      setIsAdmin(true);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  return (
    <AcademyContext.Provider
      value={{
        content,
        loadingContent,
        refreshContent,
        user,
        authReady,
        isAdmin,
        authDeniedMessage,
        clearAuthDeniedMessage,
      }}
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
