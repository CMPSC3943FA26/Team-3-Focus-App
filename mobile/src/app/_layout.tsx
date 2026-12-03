import Ionicons from '@expo/vector-icons/Ionicons';
import {
  InterTight_400Regular,
  InterTight_500Medium,
  InterTight_600SemiBold,
  InterTight_700Bold,
  useFonts,
} from '@expo-google-fonts/inter-tight';
import { Tabs } from 'expo-router/js-tabs';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { ThemeProvider, useTheme } from '../../theme/ThemeContext';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

// Screens reached from buttons, not from the tab bar. Since SDK 58 a tab with
// href: null is treated as unreachable and bounces back to Home, so these stay
// real tabs and only their tab bar item is hidden.
const HIDDEN_TAB = { tabBarItemStyle: { display: 'none' as const } };

function ThemedTabs() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: theme.colors.background },
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        tabBarLabelStyle: { fontFamily: theme.typography.family.medium },
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textSecondary,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="time-outline" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: 'Calendar',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Goals',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy-outline" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color as string} size={size} />
          ),
        }}
      />
      <Tabs.Screen name="alarms" options={HIDDEN_TAB} />
      <Tabs.Screen name="reminders" options={HIDDEN_TAB} />
      <Tabs.Screen name="quiet-hours" options={HIDDEN_TAB} />
      <Tabs.Screen name="events" options={HIDDEN_TAB} />
      <Tabs.Screen name="tasks" options={HIDDEN_TAB} />
      <Tabs.Screen name="time-log" options={HIDDEN_TAB} />
      <Tabs.Screen name="daily-target" options={HIDDEN_TAB} />
      <Tabs.Screen name="task-types" options={HIDDEN_TAB} />
    </Tabs>
  );
}

function ThemedStatusBar() {
  const { scheme } = useTheme();
  return <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />;
}

function AppGate() {
  const { ready } = useTheme();
  const [fontsLoaded, fontError] = useFonts({
    InterTight_400Regular,
    InterTight_500Medium,
    InterTight_600SemiBold,
    InterTight_700Bold,
  });

  const canRender = ready && (fontsLoaded || fontError !== null);

  useEffect(() => {
    if (canRender) {
      SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [canRender]);

  if (!canRender) {
    return null;
  }

  return (
    <>
      <ThemedStatusBar />
      <ThemedTabs />
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppGate />
    </ThemeProvider>
  );
}
