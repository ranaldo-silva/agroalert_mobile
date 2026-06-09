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

// O Contexto age como uma "memória central" do aplicativo para saber quem está logado.
const AuthContext = createContext<AuthCtx>({} as AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser]           = useState<User | null>(null);
  // isLoading começa como true enquanto o app verifica silenciosamente se já tinha alguém logado antes.
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // "Olheiro" do Firebase: Fica escutando qualquer mudança (login, logout ou expiração da sessão).
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      
      // Se já tiver usuário logado ao abrir o app, pede a permissão e atualiza o token!
      if (u) {
        try {
          const token = await notificationService.requestPermissions();
          if (token) await authService.savePushToken(u.uid, token);
        } catch (error) {
          console.log('Ignorando erro de push token:', error);
        }
      }
      
      setIsLoading(false); // Já descobrimos se tem usuário ou não, então tira a tela de loading.
    });
  }, []);

  // Faz o login, e se der certo, já tenta pedir permissão para enviar notificações (Push) para esse usuário.
  async function login(email: string, senha: string) {
    const u     = await authService.login(email, senha);
    try {
      const token = await notificationService.requestPermissions();
      if (token) await authService.savePushToken(u.uid, token);
    } catch (error) {
      console.log('Ignorando erro de push token:', error);
    }
    // Redireciona direto para o painel principal após logar
    router.replace('/dashboard');
  }

  // Igual ao login, mas criando a conta primeiro.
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
    await notificationService.limparBadge(); // Limpa as bolinhas de notificação pendentes do ícone
    router.replace('/login'); // Volta para a tela de login bloqueando voltar pro dashboard
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Atalho customizado.
 * Em qualquer tela, basta importar isso e usar: const { user, logout } = useAuth();
 */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
