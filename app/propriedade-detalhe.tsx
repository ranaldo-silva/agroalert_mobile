import React from 'react';
import { View, Text, StyleSheet, Alert, Platform } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Propriedade, Colors, S } from '@/types';
import { Button } from '@/components/ui/Button';
import { useDeletarPropriedade } from '@/features/propriedades/usePropriedades';

export default function PropriedadeDetalheScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const propriedade: Propriedade | null = data ? JSON.parse(data) : null;
  const { mutate: deletarPropriedade, isPending: isDeleting } = useDeletarPropriedade();

  if (!propriedade) return <Text>Propriedade não encontrada</Text>;

  const handleExcluir = () => {
    if (Platform.OS === 'web') {
      if (window.confirm("Tem certeza que deseja excluir esta fazenda? Esta ação não pode ser desfeita.")) {
        deletarPropriedade(propriedade.id, {
          onSuccess: () => {
            router.replace('/propriedades');
          }
        });
      }
      return;
    }

    Alert.alert(
      "Excluir Fazenda",
      "Tem certeza que deseja excluir esta fazenda? Esta ação não pode ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Excluir", 
          style: "destructive", 
          onPress: () => {
            deletarPropriedade(propriedade.id, {
              onSuccess: () => {
                router.replace('/propriedades');
              }
            });
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{propriedade.nome}</Text>
        <Button title="Voltar" onPress={() => router.canGoBack() ? router.back() : router.replace('/propriedades')} />
      </View>
      <View style={styles.content}>
        <Text style={styles.info}>Cultura: {propriedade.cultura}</Text>
        <Text style={styles.info}>Área: {propriedade.areaHa} ha</Text>
        <Text style={styles.info}>Lat: {propriedade.lat}</Text>
        <Text style={styles.info}>Lon: {propriedade.lon}</Text>
        
        <View style={{ marginTop: S.xl, gap: S.md }}>
          <Button title="Editar" onPress={() => router.push({ pathname: '/propriedade-form', params: { data } })} />
          <Button 
            title="Excluir Fazenda" 
            onPress={handleExcluir} 
            loading={isDeleting}
            style={{ backgroundColor: Colors.danger }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  header: { padding: S.lg, paddingTop: 60, backgroundColor: Colors.primary, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: Colors.white, fontSize: 24, fontWeight: 'bold' },
  content: { padding: S.lg },
  info: { fontSize: 16, marginBottom: S.sm, color: Colors.dark },
});
