import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { useAuth }            from '@/features/auth/useAuth';
import propriedadeService     from '@/firebase/propriedadeService';
import { CreatePropriedadeDTO, QueryKeys } from '@/types';

/**
 * Esses arquivos ("Hooks") usam a biblioteca React Query.
 * O React Query é como um "assistente inteligente": em vez de buscar os dados na internet
 * toda vez que você abre a tela, ele salva as informações (cache) no celular.
 * Se a internet cair ou você voltar pra tela, ele mostra os dados salvos na hora, sem loading.
 */

// Busca e salva na memória a lista de fazendas do usuário
export function usePropriedades() {
  const { user } = useAuth();
  return useQuery({
    queryKey: QueryKeys.propriedades(user?.uid), // Uma "etiqueta" para o React Query achar esses dados no cache
    queryFn:  () => propriedadeService.listar(user!.uid), // A função real que vai lá no servidor buscar
    enabled:  !!user, // Só busca se o usuário já estiver logado
  });
}

// Cria uma nova fazenda
export function useCriarPropriedade() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: (data: CreatePropriedadeDTO) =>
      propriedadeService.criar(user!.uid, data),
    onSuccess: () => {
      // InvalidateQueries diz ao app: "A lista de fazendas mudou! Apague o cache e busque de novo."
      qc.invalidateQueries({ queryKey: QueryKeys.propriedades(user?.uid) });
      Toast.show({ type: 'success', text1: 'Fazenda criada!' });
    },
    onError: () =>
      Toast.show({ type: 'error', text1: 'Erro ao criar fazenda' }),
  });
}

export function useAtualizarPropriedade() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: ({
      id, data,
    }: { id: string; data: Partial<CreatePropriedadeDTO> }) =>
      propriedadeService.atualizar(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QueryKeys.propriedades(user?.uid) });
      Toast.show({ type: 'success', text1: 'Fazenda atualizada!' });
    },
    onError: () =>
      Toast.show({ type: 'error', text1: 'Erro ao atualizar' }),
  });
}

export function useDeletarPropriedade() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: (id: string) => propriedadeService.deletar(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QueryKeys.propriedades(user?.uid) });
      Toast.show({ type: 'success', text1: 'Fazenda removida' });
    },
    onError: () =>
      Toast.show({ type: 'error', text1: 'Erro ao remover' }),
  });
}
