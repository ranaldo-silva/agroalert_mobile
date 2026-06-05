import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '@/types';

export function EmptyState({ message }: { message: string }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <Text style={{ color: Colors.gray3, textAlign: 'center', fontSize: 16 }}>{message}</Text>
    </View>
  );
}
