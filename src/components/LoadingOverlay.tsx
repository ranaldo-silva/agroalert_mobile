import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { Colors } from '@/types';

export function LoadingOverlay() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color={Colors.primary} />
    </View>
  );
}

export function LoadingFull({ message }: { message?: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" color={Colors.primary} />
      {message && <Text style={{ marginTop: 12, color: Colors.primary }}>{message}</Text>}
    </View>
  );
}
