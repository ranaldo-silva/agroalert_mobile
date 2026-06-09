import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated, Image } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '@/features/auth/useAuth';
import { Feather } from '@expo/vector-icons';
import { Colors } from '@/types';

export default function Index() {
  const { user, isLoading } = useAuth();
  const [fadeAnim] = useState(new Animated.Value(0.5));

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(fadeAnim, { toValue: 0.5, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, [fadeAnim]);

  if (isLoading) {
    return (
      <View style={styles.container}>
      <View style={styles.logoBadge}>
          <Image source={require('../assets/logo.png')} style={styles.logoImage} />
        </View>
        <Text style={styles.subtitle}>Sistema de Alertas Climáticos</Text>
        <Animated.View style={[styles.loadingDots, { opacity: fadeAnim }]}>
          <View style={styles.dot} />
          <View style={[styles.dot, { width: 16 }]} />
          <View style={styles.dot} />
        </Animated.View>
      </View>
    );
  }

  return <Redirect href={user ? '/dashboard' : '/login'} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBadge: {
    width: 130,
    height: 130,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
  },
  logoImage: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  subtitle: {
    color: Colors.light,
    fontSize: 14,
    marginBottom: 48,
  },
  loadingDots: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.white,
  }
});
