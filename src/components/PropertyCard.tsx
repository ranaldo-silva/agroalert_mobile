import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Propriedade, Colors, R } from '@/types';

export function PropertyCard({ propriedade, onPress }: { propriedade: Propriedade; onPress?: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: Colors.white,
        padding: 16,
        borderRadius: R.md,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}
    >
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 4 }}>{propriedade.nome}</Text>
      <Text style={{ color: Colors.gray4 }}>Cultura: {propriedade.cultura}</Text>
      <Text style={{ color: Colors.gray4 }}>Área: {propriedade.areaHa} ha</Text>
    </TouchableOpacity>
  );
}
