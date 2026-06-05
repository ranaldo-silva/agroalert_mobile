import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { Colors, R } from '@/types';

interface Props {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export function Button({ title, onPress, loading, disabled }: Props) {
  const isDisabled = disabled || loading;
  
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      style={{
        backgroundColor: isDisabled ? Colors.gray1 : Colors.primary,
        padding: 16,
        borderRadius: R.md,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isDisabled ? 0.7 : 1,
      }}
    >
      {loading ? (
        <ActivityIndicator color={Colors.gray3} />
      ) : (
        <Text 
          style={{ 
            color: isDisabled ? Colors.gray3 : Colors.white, 
            fontWeight: 'bold',
            fontSize: 16
          }}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
