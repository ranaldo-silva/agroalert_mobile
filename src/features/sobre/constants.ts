import Constants from 'expo-constants';

export const GIT_HASH   = 'a3f72d1';
export const VERSION    = Constants.expoConfig?.version ?? '1.0.0';
export const GITHUB_URL = 'https://github.com/fiap/agroalert-mobile';

export const INTEGRANTES = [
  { nome: 'João da Silva',  rm: 'RM123456' },
  { nome: 'Maria Santos',   rm: 'RM789012' },
  { nome: 'Pedro Oliveira', rm: 'RM345678' },
] as const;

export const TECH_INFO = [
  ['Framework',     'React Native + Expo ~51'],
  ['Navegação',     'Expo Router ~3.5'],
  ['Auth',          'Firebase Auth + Firestore'],
  ['Data Fetching', 'TanStack Query v5'],
  ['Linguagem',     'TypeScript strict'],
  ['Notificações',  'Expo Notifications ~0.28'],
  ['Versão',        VERSION],
  ['Git Hash',      GIT_HASH],
] as const;
