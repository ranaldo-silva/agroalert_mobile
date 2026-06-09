import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';
import { useAuth }           from '@/features/auth/useAuth';
import alertaService         from '@/firebase/alertaService';
import notificationService   from '@/notifications/notificationService';
import { NivelRisco, QueryKeys } from '@/types';

// Busca e faz cache de todos os alertas. Se `nivel` for passado, busca só aquele nível (ex: ALTO)
export function useAlertas(nivel?: NivelRisco) {
  const { user } = useAuth();
  return useQuery({
    queryKey: QueryKeys.alertas(user?.uid),
    queryFn:  () => alertaService.listar(user!.uid, nivel),
    enabled:  !!user,
  });
}

// Quando uma notificação é lida, marcamos no servidor e limpamos a bolinha vermelha no ícone do app
export function useMarcarLido() {
  const qc       = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: (id: string) => alertaService.marcarLido(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: QueryKeys.alertas(user?.uid) }); // Força atualizar a lista na tela
      notificationService.limparBadge(); // Remove a bolinha de notificação do celular
    },
    onError: () =>
      Toast.show({ type: 'error', text1: 'Erro ao marcar como lido' }),
  });
}

// Botão mágico para limpar tudo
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

// Este não está sendo usado atualmente (lista alertas de uma propriedade específica)
export function useAlertasPorPropriedade(propriedadeId: string) {
  return useQuery({
    queryKey: QueryKeys.clima(propriedadeId),
    queryFn:  () => alertaService.listarPorPropriedade(propriedadeId),
    enabled:  !!propriedadeId,
  });
}
