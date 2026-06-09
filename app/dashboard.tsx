import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useAuth } from '@/features/auth/useAuth';
import { useAlertas } from '@/features/alertas/useAlertas';
import { usePropriedades } from '@/features/propriedades/usePropriedades';
import { useClimaAtual } from '@/features/clima/useClima';
import { Button } from '@/components/ui/Button';
import { AlertCard } from '@/components/AlertCard';
import { ClimaCard } from '@/components/ClimaCard';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import notificationService from '@/notifications/notificationService';
import { Colors, S, R } from '@/types';

/**
 * TELA PRINCIPAL (DASHBOARD)
 * É a primeira tela que o usuário vê após fazer login.
 * Ela junta as informações de Clima, Alertas e atalhos rápidos num lugar só.
 */
export default function DashboardScreen() {
  const { user, logout } = useAuth();
  
  // O React Query já vai na internet (se precisar) e traz os alertas e fazendas pra gente.
  // Se já tiver feito isso antes, ele só carrega do cache instantaneamente!
  const { data: alertas, isLoading } = useAlertas();
  
  const { data: propriedades } = usePropriedades();
  
  // Pegamos o ID da primeira fazenda do usuário só para mostrar o clima dela como resumo
  const primeiraPropriedade = propriedades && propriedades.length > 0 ? propriedades[0].id : undefined;
  
  // Passamos a fazenda para o hook de clima, e ele já nos devolve a temperatura e umidade prontinhas
  const { data: clima, isLoading: isLoadingClima } = useClimaAtual(primeiraPropriedade);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Image source={require('../assets/logo.png')} style={styles.headerLogo} resizeMode="contain" />
          <View>
            <Text style={styles.appName}>Agro Alert</Text>
            <Text style={styles.welcome}>Olá, {user?.displayName || 'Agricultor'}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={logout} activeOpacity={0.7} style={{ padding: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20 }}>
          <Feather name="log-out" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionCard} activeOpacity={0.7} onPress={() => router.push('/propriedades')}>
          <View style={styles.actionIcon}>
            <Feather name="map" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.actionTitle}>Fazendas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} activeOpacity={0.7} onPress={() => router.push('/alertas')}>
          <View style={styles.actionIcon}>
            <Feather name="bell" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.actionTitle}>Alertas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} activeOpacity={0.7} onPress={() => router.push('/sobre')}>
          <View style={styles.actionIcon}>
            <Feather name="info" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.actionTitle}>Sobre</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <View style={{ marginBottom: 16 }}>
          <Button 
            title="Testar Notificação Local" 
            onPress={() => notificationService.enviarAlertaLocal('ALTO', 'VENTOS_FORTES', 'Fazenda Teste', 'demo-1')}
          />
        </View>
        {primeiraPropriedade && (
          <ClimaCard dado={clima || null} isLoading={isLoadingClima} />
        )}
        
        <Text style={styles.sectionTitle}>Últimos Alertas</Text>
        {isLoading ? <LoadingOverlay /> : alertas?.slice(0, 3).map(a => <AlertCard key={a.id} alerta={a} />)}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray1 },
  header: { padding: S.lg, backgroundColor: Colors.primary, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60 },
  headerTitleContainer: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  headerLogo: { 
    width: 44, 
    height: 44, 
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  appName: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 },
  welcome: { color: Colors.white, fontSize: 20, fontWeight: 'bold' },
  actionsGrid: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: S.lg,
    paddingBottom: 0,
    gap: 12
  },
  actionCard: {
    flex: 1,
    height: 110,
    backgroundColor: Colors.white,
    padding: S.md,
    borderRadius: 20,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    elevation: 4,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  actionIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#F0F8F1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.dark,
  },
  content: { padding: S.lg },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: S.sm, color: Colors.dark },
});
