'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { User } from '@/types';
import { authAPI } from '@/services/api';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    const initAuth = async () => {
      try {
        const savedToken = localStorage.getItem('ltf_token');
        const savedUser = localStorage.getItem('ltf_user');

        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(JSON.parse(savedUser));

          // Verify token is still valid
          const { data } = await authAPI.getMe();
          if (data.success) {
            setUser(data.user);
            localStorage.setItem('ltf_user', JSON.stringify(data.user));
          }
        }
      } catch {
        // Token expired or invalid
        localStorage.removeItem('ltf_token');
        localStorage.removeItem('ltf_user');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    try {
      const { data } = await authAPI.login({ email, password });

      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('ltf_token', data.token);
        localStorage.setItem('ltf_user', JSON.stringify(data.user));
        toast.success(`Bienvenue, ${data.user.name}! ✨`);
        return true;
      }
      return false;
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Erreur de connexion';
      toast.error(message);
      return false;
    }
  }, []);

  const register = useCallback(async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const { data } = await authAPI.register({ name, email, password });

      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('ltf_token', data.token);
        localStorage.setItem('ltf_user', JSON.stringify(data.user));
        toast.success('Compte créé avec succès! ✨');
        return true;
      }
      return false;
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Erreur lors de l\'inscription';
      toast.error(message);
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('ltf_token');
    localStorage.removeItem('ltf_user');
    toast.success('À bientôt! 👋');
  }, []);

  const updateUser = useCallback((userData: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...userData };
      localStorage.setItem('ltf_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await authAPI.getMe();
      if (data.success) {
        setUser(data.user);
        localStorage.setItem('ltf_user', JSON.stringify(data.user));
      }
    } catch {
      // Silent fail
    }
  }, []);

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isLoading,
      isAuthenticated: !!user && !!token,
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout,
      updateUser,
      refreshUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
