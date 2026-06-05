import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { useAuth }            from '@/features/auth/useAuth';
import propriedadeService     from '@/firebase/propriedadeService';
import { CreatePropriedadeDTO, QueryKeys } from '@/types';

export function usePropriedades() {
  const { user } = useAuth();
  return useQuery({
    queryKey: QueryKeys.propriedades(user?.uid),
    queryFn:  () => propriedadeService.listar(user!.uid),
    enabled:  !!user,
  });
}

export function useCriarPropriedade() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: (data: CreatePropriedadeDTO) =>
      propriedadeService.criar(user!.uid, data),
    onSuccess: () => {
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
