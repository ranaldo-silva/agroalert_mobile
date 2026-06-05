import React from 'react';
import { View, Text } from 'react-native';
import { NivelRisco, Risk, R } from '@/types';

export function RiskBadge({ level }: { level: NivelRisco }) {
  const r = Risk[level];
  return (
    <View style={{
      flexDirection: 'row', alignItems: 'center', gap: 5,
      backgroundColor: r.bg, borderRadius: R.full,
      paddingHorizontal: 10, paddingVertical: 4,
    }}>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: r.dot }} />
      <Text style={{ fontSize: 11, fontWeight: '700', color: r.text }}>{r.label}</Text>
    </View>
  );
}
