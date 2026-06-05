import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { useAuth }           from '@/features/auth/useAuth';
import alertaService         from '@/firebase/alertaService';
import notificationService   from '@/notifications/notificationService';
import { NivelRisco, QueryKeys } from '@/types';

export function useAlertas(nivel?: NivelRisco) {
  const { user } = useAuth();
  return useQuery({
    queryKey: QueryKeys.alertas(user?.uid),
    queryFn:  () => alertaService.listar(user!.uid, nivel),
    enabled:  !!user,
  });
}

export function useAlertasPorPropriedade(propriedadeId: string) {
  return useQuery({
    queryKey: QueryKeys.clima(propriedadeId),
    queryFn:  () => alertaService.listarPorPropriedade(propriedadeId),
    enabled:  !!propriedadeId,
  });
}

export function useMarcarLido() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: (id: string) => alertaService.marcarLido(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QueryKeys.alertas(user?.uid) });
      notificationService.limparBadge();
    },
    onError: () =>
      Toast.show({ type: 'error', text1: 'Erro ao marcar como lido' }),
  });
}

export function useMarcarTodosLidos() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: () => alertaService.marcarTodosLidos(user!.uid),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QueryKeys.alertas(user?.uid) });
      notificationService.limparBadge();
      Toast.show({ type: 'success', text1: 'Todos marcados como lidos' });
    },
  });
}
