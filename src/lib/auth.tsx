'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// ═══════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatarUrl: string | null;
  role: string;
  subscriptionTier: string;
  onboardingDone: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, role?: string, name?: string) => Promise<AuthUser | null>;
  signOut: () => void;
  isAuthenticated: boolean;
}

// ═══════════════════════════════════════════════════
// CONTEXT
// ═══════════════════════════════════════════════════

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => null,
  signOut: () => {},
  isAuthenticated: false,
});

// ═══════════════════════════════════════════════════
// PROVIDER
// Demo auth — stores user ID in localStorage.
// Replace with Clerk when ready.
// ═══════════════════════════════════════════════════

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const userId = localStorage.getItem('archion_user_id');
    if (userId) {
      fetch(`/api/auth/me?userId=${userId}`)
        .then(res => res.ok ? res.json() : null)
        .then(data => {
          if (data) setUser(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const signIn = useCallback(async (email: string, role?: string, name?: string): Promise<AuthUser | null> => {
    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, name }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      localStorage.setItem('archion_user_id', data.id);
      setUser(data);
      return data;
    } catch {
      return null;
    }
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem('archion_user_id');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

// ═══════════════════════════════════════════════════
// HOOKS
// ═══════════════════════════════════════════════════

export function useAuth() {
  return useContext(AuthContext);
}

export function useRequireAuth() {
  const auth = useContext(AuthContext);
  useEffect(() => {
    if (!auth.loading && !auth.isAuthenticated) {
      window.location.href = '/auth/signin';
    }
  }, [auth.loading, auth.isAuthenticated]);
  return auth;
}
