import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { usePropriedades } from '@/features/propriedades/usePropriedades';
import { PropertyCard } from '@/components/PropertyCard';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { EmptyState } from '@/components/EmptyState';
import { Button } from '@/components/ui/Button';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Colors, S } from '@/types';

export default function PropriedadesScreen() {
  const { data: propriedades, isLoading } = usePropriedades();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.canGoBack() ? router.back() : router.replace('/dashboard')} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color={Colors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Fazendas</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={() => router.push('/propriedade-form')}>
          <Feather name="plus" size={20} color={Colors.primary} />
          <Text style={styles.addButtonText}>Nova</Text>
        </TouchableOpacity>
      </View>
      {isLoading ? <LoadingOverlay /> : (
        <FlatList
          data={propriedades}
          keyExtractor={p => p.id}
          contentContainerStyle={{ padding: S.lg }}
          renderItem={({ item }) => (
            <PropertyCard
              propriedade={item}
              onPress={() => router.push({ pathname: '/propriedade-detalhe', params: { data: JSON.stringify(item) } })}
            />
          )}
          ListEmptyComponent={<EmptyState message="Nenhuma propriedade encontrada." />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray1 },
  header: { padding: S.lg, paddingTop: 60, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.primary },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.white },
  addButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.white, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, gap: 6, elevation: 2 },
  addButtonText: { color: Colors.primary, fontWeight: 'bold' }
});
