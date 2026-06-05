import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';
import { router } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/features/auth/AuthContext';
import notificationService from '@/notifications/notificationService';

try { SplashScreen.preventAutoHideAsync(); } catch (_) { /* web fallback */ }

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 120_000, retry: 2, refetchOnWindowFocus: false },
  },
});

export default function RootLayout() {
  useEffect(() => {
    setTimeout(() => {
      try { SplashScreen.hideAsync(); } catch (_) { /* web fallback */ }
    }, 2500);
    const sub = notificationService.addResponseListener((res) => {
      const data = res.notification.request.content.data as { screen?: string };
      if (data?.screen === 'alertas') router.push('/alertas');
    });
    return () => notificationService.remove(sub);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
          <Toast />
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
