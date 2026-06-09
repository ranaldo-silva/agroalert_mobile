import { useQuery } from '@tanstack/react-query';
import climaService from '@/firebase/climaService';

export const QueryKeysClima = {
  atual: (propriedadeId?: string) => ['climaAtual', propriedadeId] as const,
};

// Hook inteligente que fica buscando o clima atualizado da fazenda
export function useClimaAtual(propriedadeId?: string) {
  return useQuery({
    queryKey: QueryKeysClima.atual(propriedadeId),
    queryFn: () => climaService.getUltimoDadoClimatico(propriedadeId!),
    enabled: !!propriedadeId, // Se não tiver fazenda selecionada, não busca nada pra economizar internet
    refetchInterval: 60000, // Atualiza a cada 1 minuto automaticamente (Polling), mantendo o clima sempre fresco!
  });
}
