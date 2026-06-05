import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { auth } from './config';
import { api } from '@/services/api';

const authService = {
  async login(email: string, senha: string): Promise<User> {
    const { user } = await signInWithEmailAndPassword(auth, email, senha);
    await api.post('/api/agricultores/sync', {});
    return user;
  },

  async register(
    nome: string,
    email: string,
    senha: string,
    telefone?: string,
  ): Promise<User> {
    const { user } = await createUserWithEmailAndPassword(auth, email, senha);
    await updateProfile(user, { displayName: nome });
    await api.post('/api/agricultores/sync', { nome, telefone: telefone ?? '' });
    return user;
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  async savePushToken(uid: string, token: string): Promise<void> {
    await api.post('/api/agricultores/push-token', { pushToken: token });
  },
};

export default authService;
