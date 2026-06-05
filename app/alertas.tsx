import React from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useAlertas, useMarcarLido } from '@/features/alertas/useAlertas';
import { AlertCard } from '@/components/AlertCard';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/Button';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Colors, S } from '@/types';

export default function AlertasScreen() {
  const { data: alertas, isLoading } = useAlertas();
  const marcarLido = useMarcarLido();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.canGoBack() ? router.back() : router.replace('/dashboard')} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={Colors.white} />
          <Text style={styles.headerTitle}>Alertas</Text>
        </TouchableOpacity>
      </View>
      {isLoading ? <LoadingOverlay /> : (
        <FlatList
          data={alertas}
          keyExtractor={a => a.id}
          contentContainerStyle={{ padding: S.lg }}
          renderItem={({ item }) => (
            <AlertCard
              alerta={item}
              onPress={() => { if (!item.lido) marcarLido.mutate(item.id); }}
            />
          )}
          ListEmptyComponent={<EmptyState message="Nenhum alerta." />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray1 },
  header: { padding: S.lg, paddingTop: 60, backgroundColor: Colors.primary },
  backButton: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.white },
});
