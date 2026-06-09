import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Alerta, Colors, R } from '@/types';
import { RiskBadge } from './RiskBadge';
import { Feather } from '@expo/vector-icons';

export function AlertCard({ alerta, onPress }: { alerta: Alerta; onPress?: () => void }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        backgroundColor: Colors.white,
        padding: 18,
        borderRadius: 20,
        marginBottom: 12,
        opacity: alerta.lido ? 0.6 : 1,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.03)',
        borderLeftWidth: 5,
        borderLeftColor: alerta.lido ? Colors.gray2 : Colors.primary,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12
      }}
    >
      <View style={{
        width: 40, height: 40, borderRadius: 20, backgroundColor: alerta.lido ? Colors.gray1 : '#FFF3E0', 
        alignItems: 'center', justifyContent: 'center'
      }}>
        <Feather name={alerta.lido ? "check" : "alert-triangle"} size={20} color={alerta.lido ? Colors.gray3 : '#F57C00'} />
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4, alignItems: 'center' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 16, color: Colors.dark }}>{alerta.propriedadeNome}</Text>
          <RiskBadge level={alerta.nivelRisco} />
        </View>
        <Text style={{ color: Colors.gray4, fontSize: 13, lineHeight: 18 }}>{alerta.descricao}</Text>
      </View>
    </TouchableOpacity>
  );
}
