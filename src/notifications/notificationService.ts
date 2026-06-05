import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { NivelRisco, TipoAlerta } from '@/types';

const isWeb = Platform.OS === 'web';

if (!isWeb) {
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
  ALTO:  '🔴 ALTO RISCO',
  MEDIO: '🟡 Médio Risco',
  BAIXO: '🟢 Baixo Risco',
};

const notificationService = {
  async requestPermissions(): Promise<string | null> {
    try {
      if (isWeb) return null;

      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('agroalert', {
          name:             'Alertas Climáticos',
          importance:       Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor:       '#1B5E20',
          sound:            'default',
        });
      }

      const { status: existing } = await Notifications.getPermissionsAsync();
      console.log('[AgroAlert] Permissão atual:', existing);

      let finalStatus = existing;
      if (existing !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
        console.log('[AgroAlert] Permissão solicitada, resultado:', status);
      }

      if (finalStatus !== 'granted') {
        console.log('[AgroAlert] Permissão de notificação negada');
        return null;
      }

      const projectId = Constants.expoConfig?.extra?.eas?.projectId;
      if (!projectId) {
        console.log('[AgroAlert] projectId EAS não encontrado no expoConfig');
        return null;
      }

      const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
      console.log('[AgroAlert] Push Token obtido:', data);
      return data;
    } catch (error) {
      console.log('[AgroAlert] Push Token Error:', error);
      return null;
    }
  },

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
