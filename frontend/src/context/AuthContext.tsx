'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import api from '@/lib/api';
import { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const initialRefreshDone = useRef(false);

  const refreshUser = useCallback(async () => {
    try {
      const res = await api.get('/user/me');
      setUser(res.data);
    } catch {
      setUser(null);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialRefreshDone.current) return;
    initialRefreshDone.current = true;

    const token = localStorage.getItem('token');
    setTimeout(() => {
      if (token) {
        void refreshUser();
      } else {
        setLoading(false);
      }
    }, 0);
  }, [refreshUser]);

  const login = (token: string) => {
    localStorage.setItem('token', token);
    void refreshUser();
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
        <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
        {children}
        </AuthContext.Provider>
    </div>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
