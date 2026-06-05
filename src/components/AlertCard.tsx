import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Alerta, Colors, R } from '@/types';
import { RiskBadge } from './RiskBadge';

export function AlertCard({ alerta, onPress }: { alerta: Alerta; onPress?: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: Colors.white,
        padding: 16,
        borderRadius: R.md,
        marginBottom: 12,
        opacity: alerta.lido ? 0.7 : 1,
        borderLeftWidth: 4,
        borderLeftColor: alerta.lido ? Colors.gray2 : Colors.primary,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{alerta.propriedadeNome}</Text>
        <RiskBadge level={alerta.nivelRisco} />
      </View>
      <Text style={{ color: Colors.gray4 }}>{alerta.descricao}</Text>
    </TouchableOpacity>
  );
}
