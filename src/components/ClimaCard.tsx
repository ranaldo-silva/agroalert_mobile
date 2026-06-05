import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { DadoClimatico, Colors, R, S } from '@/types';

interface ClimaCardProps {
  dado: DadoClimatico | null;
  isLoading?: boolean;
}

export function ClimaCard({ dado, isLoading }: ClimaCardProps) {
  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={styles.loadingText}>Carregando clima atual...</Text>
      </View>
    );
  }

  if (!dado) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <Text style={styles.loadingText}>Nenhum dado climático disponível no momento.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Clima Atual</Text>
      
      <View style={styles.grid}>
        <View style={styles.item}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(74, 222, 128, 0.15)' }]}>
            <Feather name="thermometer" size={24} color="#4ade80" />
          </View>
          <View>
            <Text style={styles.value}>{dado.temperatura.toFixed(1)}°C</Text>
            <Text style={styles.label}>Temperatura</Text>
          </View>
        </View>

        <View style={styles.item}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(96, 165, 250, 0.15)' }]}>
            <Feather name="droplet" size={24} color="#60a5fa" />
          </View>
          <View>
            <Text style={styles.value}>{dado.umidade.toFixed(0)}%</Text>
            <Text style={styles.label}>Umidade</Text>
          </View>
        </View>

        <View style={styles.item}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(250, 204, 21, 0.15)' }]}>
            <Feather name="cloud-rain" size={24} color="#facc15" />
          </View>
          <View>
            <Text style={styles.value}>{dado.precipitacao.toFixed(1)} <Text style={styles.unit}>mm/h</Text></Text>
            <Text style={styles.label}>Precipitação</Text>
          </View>
        </View>

        <View style={styles.item}>
          <View style={[styles.iconBox, { backgroundColor: 'rgba(167, 139, 250, 0.15)' }]}>
            <Feather name="wind" size={24} color="#a78bfa" />
          </View>
          <View>
            <Text style={styles.value}>{dado.velocidadeVento.toFixed(0)} <Text style={styles.unit}>km/h</Text></Text>
            <Text style={styles.label}>Vento</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: R.lg,
    padding: S.lg,
    marginBottom: S.md,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    color: Colors.gray4,
    fontSize: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.dark,
    marginBottom: S.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: S.md,
  },
  item: {
    width: '46%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.dark,
  },
  unit: {
    fontSize: 12,
    fontWeight: 'normal',
    color: Colors.gray4,
  },
  label: {
    fontSize: 12,
    color: Colors.gray4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },
});
