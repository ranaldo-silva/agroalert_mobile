import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform, Alert, Linking } from 'react-native';
import { NivelRisco, TipoAlerta } from '@/types';

// Verifica se o app está rodando no navegador (web). Notificações nativas não funcionam na web.
const isWeb = Platform.OS === 'web';

if (!isWeb) {
  // Configuração global: Diz ao celular como se comportar quando uma notificação chega
  // com o app aberto. Aqui pedimos para mostrar o aviso no topo da tela e tocar o som.
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge:  true,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}

const RISK_LABEL: Record<NivelRisco, string> = {
  ALTO:  '⚠️ ALTO RISCO',
  MEDIO: '🟡 Médio Risco',
  BAIXO: '🟢 Baixo Risco',
};

/**
 * Serviço responsável pelas Notificações Push (aquelas que aparecem na tela de bloqueio do celular).
 */
const notificationService = {
  // Pede autorização ao usuário para enviar notificações e gera um código único (Token) para o aparelho.
  async requestPermissions(): Promise<string | null> {
    try {
      if (isWeb) return null;

      // No Android, é obrigatório criar um "Canal" de notificação (para configurações de som e vibração)
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('agroalert', {
          name:             'Alertas Climáticos',
          importance:       Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor:       '#1B5E20',
          sound:            'default',
        });
      }

      // Verifica se o usuário já deu permissão antes
      const { status: existing } = await Notifications.getPermissionsAsync();
      console.log('[AgroAlert] Permissão atual:', existing);

      // Se ainda não deu, exibe o pop-up nativo do celular perguntando: "Permitir notificações?"
      let finalStatus = existing;
      if (existing !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
        console.log('[AgroAlert] Permissão solicitada, resultado:', status);
      }

      if (finalStatus !== 'granted') {
        console.log('[AgroAlert] Permissão de notificação negada');
        if (!isWeb) {
          Alert.alert(
            'Notificações Desativadas',
            'Para receber os alertas climáticos, você precisa ativar as notificações nas configurações do seu celular.',
            [
              { text: 'Agora Não', style: 'cancel' },
              { text: 'Abrir Configurações', onPress: () => Linking.openSettings() }
            ]
          );
        }
        return null;
      }

      const projectId = Constants.expoConfig?.extra?.eas?.projectId;
      if (!projectId) {
        console.log('[AgroAlert] projectId EAS não encontrado no expoConfig');
        return null;
      }

      // Comunica com o servidor da Expo para gerar o "endereço" de notificação deste celular específico
      const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
      console.log('[AgroAlert] Push Token obtido:', data);
      return data;
    } catch (error) {
      console.log('[AgroAlert] Push Token Error:', error);
      return null;
    }
  },

  // Dispara uma notificação "falsa" localmente apenas para demonstração
  async enviarAlertaLocal(
    nivelRisco: NivelRisco,
    tipoAlerta: TipoAlerta,
    propriedadeNome: string,
    alertaId: string,
  ): Promise<void> {
    if (isWeb) return;
    await Notifications.scheduleNotificationAsync({
      content: {
        title: RISK_LABEL[nivelRisco],
        body:  `${tipoAlerta.replace(/_/g, ' ')} em ${propriedadeNome}`,
        data:  { alertaId, screen: 'alertas' },
        sound: 'default',
        badge: 1,
      },
      trigger: null,
    });
  },

  // Zera o contador vermelho no ícone do aplicativo (aquela bolinha vermelha)
  async limparBadge(): Promise<void> {
    if (isWeb) return;
    await Notifications.setBadgeCountAsync(0);
  },

  addResponseListener(
    cb: (r: Notifications.NotificationResponse) => void,
  ): Notifications.Subscription | null {
    if (isWeb) return null;
    return Notifications.addNotificationResponseReceivedListener(cb);
  },

  remove(sub: Notifications.Subscription | null): void {
    if (sub) sub.remove();
  },
};

export default notificationService;
