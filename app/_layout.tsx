import { DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Appearance } from 'react-native';
import 'react-native-reanimated';

import { PwaUpdateBanner } from '@/components/pwa-update-banner';
import { AppColors } from '@/constants/app-theme';
import { ObservationsProvider } from '@/context/observations';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    primary: AppColors.accent,
    background: AppColors.background,
    card: AppColors.surface,
    text: AppColors.text,
    border: AppColors.border,
    notification: AppColors.danger,
  },
};

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  useEffect(() => {
    if (process.env.EXPO_OS !== 'web') {
      Appearance.setColorScheme('light');
    }
    if (process.env.EXPO_OS === 'android') {
      NavigationBar.setStyle('light');
    }
  }, []);

  return (
    <NavigationThemeProvider value={navigationTheme}>
      <ObservationsProvider>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="target/[targetId]" options={{ headerShown: false }} />
          <Stack.Screen name="session/[sessionId]" options={{ headerShown: false }} />
          <Stack.Screen name="quick-entry" options={{ headerShown: false }} />
        </Stack>
        <PwaUpdateBanner />
        <StatusBar style="dark" />
      </ObservationsProvider>
    </NavigationThemeProvider>
  );
}
