export type NivelRisco = 'ALTO' | 'MEDIO' | 'BAIXO';

export type TipoAlerta =
  | 'CHUVA_INTENSA' | 'SECA'    | 'GRANIZO'
  | 'VENTO_FORTE'   | 'GEADA'   | 'INUNDACAO'
  | 'TEMPESTADE';

export interface Agricultor {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
  pushToken?: string;
}

export interface Propriedade {
  id: string;
  nome: string;
  lat: number;
  lon: number;
  areaHa: number;
  cultura: string;
  agricultorId: string;
  createdAt: string;
}

export interface CreatePropriedadeDTO {
  nome: string;
  lat: number;
  lon: number;
  areaHa: number;
  cultura: string;
}

export interface Alerta {
  id: string;
  propriedadeId: string;
  propriedadeNome: string;
  tipoAlerta: TipoAlerta;
  nivelRisco: NivelRisco;
  descricao: string;
  dtGeracao: string;
  lido: boolean;
}

export interface DadoClimatico {
  dt: string;
  temperatura: number;
  umidade: number;
  precipitacao: number;
  velocidadeVento: number;
}

// ── TanStack Query Keys ──────────────────────────────────────────
export const QueryKeys = {
  alertas:      (uid?: string) => ['alertas', uid]      as const,
  propriedades: (uid?: string) => ['propriedades', uid] as const,
  clima:        (id: string)   => ['clima', id]         as const,
} as const;

// ── Theme ────────────────────────────────────────────────────────
export const Colors = {
  primary:     '#1B5E20',
  primary2:    '#2E7D32',
  primary3:    '#388E3C',
  accent:      '#8BC34A',
  accentDark:  '#558B2F',
  light:       '#A5D6A7',
  lighter:     '#E8F5E9',
  warn:        '#F57F17',
  warnLight:   '#FFF8E1',
  danger:      '#C62828',
  dangerLight: '#FFEBEE',
  white:       '#FFFFFF',
  gray1:       '#F5F5F5',
  gray2:       '#E0E0E0',
  gray3:       '#9E9E9E',
  gray4:       '#616161',
  dark:        '#1A1A1A',
} as const;

export const Risk: Record<NivelRisco, {
  bg: string; text: string; dot: string; label: string;
}> = {
  ALTO:  { bg: '#FFEBEE', text: '#C62828', dot: '#C62828', label: 'Alto Risco'  },
  MEDIO: { bg: '#FFF8E1', text: '#F57F17', dot: '#F57F17', label: 'Médio Risco' },
  BAIXO: { bg: '#E8F5E9', text: '#558B2F', dot: '#8BC34A', label: 'Baixo Risco' },
};

export const S = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const R = { sm: 8, md: 12, lg: 16, xl: 20, xxl: 28, full: 999 } as const;
