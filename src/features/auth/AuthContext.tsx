import React, {
  createContext, useContext,
  useEffect, useState, ReactNode,
} from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { router } from 'expo-router';
import { auth }              from '@/firebase/config';
import authService           from '@/firebase/authService';
import notificationService   from '@/notifications/notificationService';

interface AuthCtx {
  user: User | null;
  isLoading: boolean;
  login:    (email: string, senha: string) => Promise<void>;
  register: (nome: string, email: string, senha: string, tel?: string) => Promise<void>;
  logout:   () => Promise<void>;
}

const AuthContext = createContext<AuthCtx>({} as AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]           = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setIsLoading(false);
    });
  }, []);

  async function login(email: string, senha: string) {
    const u     = await authService.login(email, senha);
    try {
      const token = await notificationService.requestPermissions();
      if (token) await authService.savePushToken(u.uid, token);
    } catch (error) {
      console.log('Ignorando erro de push token:', error);
    }
    router.replace('/dashboard');
  }

  async function register(nome: string, email: string, senha: string, tel?: string) {
    const u     = await authService.register(nome, email, senha, tel);
    try {
      const token = await notificationService.requestPermissions();
      if (token) await authService.savePushToken(u.uid, token);
    } catch (error) {
      console.log('Ignorando erro de push token:', error);
    }
    router.replace('/dashboard');
  }

  async function logout() {
    await authService.logout();
    await notificationService.limparBadge();
    router.replace('/login');
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
