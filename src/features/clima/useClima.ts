import { useQuery } from '@tanstack/react-query';
import climaService from '@/firebase/climaService';

export const QueryKeysClima = {
  atual: (propriedadeId?: string) => ['climaAtual', propriedadeId] as const,
};

export function useClimaAtual(propriedadeId?: string) {
  return useQuery({
    queryKey: QueryKeysClima.atual(propriedadeId),
    queryFn: () => climaService.getUltimoDadoClimatico(propriedadeId!),
    enabled: !!propriedadeId,
    refetchInterval: 60000, // Atualiza a cada 1 minuto automaticamente
  });
}
