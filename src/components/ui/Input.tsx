import React from 'react';
import { TextInput, View, Text, TextInputProps, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, R } from '@/types';

interface Props extends TextInputProps {
  label: string;
  leftIcon?: keyof typeof Feather.glyphMap;
  rightIcon?: keyof typeof Feather.glyphMap;
  onRightIconPress?: () => void;
}

export function Input({ label, leftIcon, rightIcon, onRightIconPress, ...rest }: Props) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ marginBottom: 8, color: Colors.dark, fontSize: 14, fontWeight: '500' }}>
        {label}
      </Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: Colors.gray2,
          borderRadius: R.md,
          backgroundColor: Colors.white,
          paddingHorizontal: 12,
          height: 50,
        }}
      >
        {leftIcon && (
          <Feather name={leftIcon} size={20} color={Colors.gray3} style={{ marginRight: 10 }} />
        )}
        
        <TextInput
          style={{
            flex: 1,
            color: Colors.dark,
            fontSize: 16,
            height: '100%',
          }}
          placeholderTextColor={Colors.gray3}
          {...rest}
        />

        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress} disabled={!onRightIconPress} style={{ padding: 4 }}>
            <Feather name={rightIcon} size={20} color={Colors.gray3} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
