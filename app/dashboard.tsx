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
import { Colors, S, R } from '@/types';

export default function DashboardScreen() {
  const { user, logout } = useAuth();
  const { data: alertas, isLoading } = useAlertas();
  
  const { data: propriedades } = usePropriedades();
  const primeiraPropriedade = propriedades && propriedades.length > 0 ? propriedades[0].id : undefined;
  
  const { data: clima, isLoading: isLoadingClima } = useClimaAtual(primeiraPropriedade);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Image source={require('../assets/icon.png')} style={styles.headerLogo} resizeMode="contain" />
          <View>
            <Text style={styles.appName}>Agro Alert</Text>
            <Text style={styles.welcome}>Olá, {user?.displayName || 'Agricultor'}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={logout} style={{ padding: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20 }}>
          <Feather name="log-out" size={20} color={Colors.white} />
        </TouchableOpacity>
      </View>
      <View style={styles.actionsGrid}>
        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/propriedades')}>
          <View style={styles.actionIcon}>
            <Feather name="map" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.actionTitle}>Fazendas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/alertas')}>
          <View style={styles.actionIcon}>
            <Feather name="bell" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.actionTitle}>Alertas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard} onPress={() => router.push('/sobre')}>
          <View style={styles.actionIcon}>
            <Feather name="info" size={24} color={Colors.primary} />
          </View>
          <Text style={styles.actionTitle}>Sobre</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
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
  headerLogo: { width: 44, height: 44, borderRadius: 10 },
  appName: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 },
  welcome: { color: Colors.white, fontSize: 20, fontWeight: 'bold' },
  actionsGrid: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: S.lg,
    paddingBottom: 0 
  },
  actionCard: {
    width: '31%',
    backgroundColor: Colors.white,
    paddingVertical: S.md,
    paddingHorizontal: S.xs,
    borderRadius: R.lg,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.lighter,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.dark,
    textAlign: 'center',
  },
  content: { padding: S.lg },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: S.sm, color: Colors.dark },
});
