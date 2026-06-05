import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useCriarPropriedade, useAtualizarPropriedade } from '@/features/propriedades/usePropriedades';
import { Propriedade, Colors, S } from '@/types';

export default function PropriedadeFormScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const propriedade: Propriedade | null = data ? JSON.parse(data) : null;

  const [nome, setNome] = useState(propriedade?.nome || '');
  const [cultura, setCultura] = useState(propriedade?.cultura || '');
  const [area, setArea] = useState(propriedade?.areaHa.toString() || '');
  const [lat, setLat] = useState(propriedade?.lat.toString() || '');
  const [lon, setLon] = useState(propriedade?.lon.toString() || '');

  const criar = useCriarPropriedade();
  const atualizar = useAtualizarPropriedade();

  const handleSave = () => {
    const payload = {
      nome,
      cultura,
      areaHa: Number(area),
      lat: Number(lat),
      lon: Number(lon),
    };

    if (propriedade) {
      atualizar.mutate({ id: propriedade.id, data: payload }, { onSuccess: () => router.canGoBack() ? router.back() : router.replace('/propriedades') });
    } else {
      criar.mutate(payload, { onSuccess: () => router.canGoBack() ? router.back() : router.replace('/propriedades') });
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Input label="Nome" value={nome} onChangeText={setNome} placeholder="Ex: Fazenda Bela Vista" />
      <Input label="Cultura" value={cultura} onChangeText={setCultura} placeholder="Ex: Soja, Milho, Café" />
      <Input label="Área (ha)" value={area} onChangeText={setArea} keyboardType="numeric" placeholder="Ex: 150.5" />
      <Input label="Latitude" value={lat} onChangeText={setLat} keyboardType="numeric" placeholder="Ex: -23.5505" />
      <Input label="Longitude" value={lon} onChangeText={setLon} keyboardType="numeric" placeholder="Ex: -46.6333" />
      <Button title="Salvar" onPress={handleSave} loading={criar.isPending || atualizar.isPending} />
      <Button title="Cancelar" onPress={() => router.canGoBack() ? router.back() : router.replace('/propriedades')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white },
  content: { padding: S.lg, paddingTop: 60, gap: S.md },
});
