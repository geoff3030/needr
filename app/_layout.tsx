import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme, Platform } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { lightTheme, darkTheme } from '../src/theme';
import { useAppStore } from '../src/store/useAppStore';
import '../global.css';

// Inject buttery smooth CSS animations for web
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatIn {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0px) scale(1);
      }
    }
  `;
  document.head.appendChild(style);
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;
  const loadHistory = useAppStore((state) => state.loadHistory);

  // Load history on app start
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: theme.colors.surface,
            },
            headerTintColor: theme.colors.onSurface,
            headerTitleStyle: {
              fontWeight: '600',
            },
            contentStyle: {
              backgroundColor: theme.colors.background,
            },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Needs Navigator',
              headerShown: true,
            }}
          />
          <Stack.Screen
            name="emotions"
            options={{
              title: 'How are you feeling?',
            }}
          />
          <Stack.Screen
            name="needs"
            options={{
              title: 'What do you need?',
            }}
          />
          <Stack.Screen
            name="behaviors"
            options={{
              title: 'Behaviors',
            }}
          />
          <Stack.Screen
            name="plan"
            options={{
              title: 'Your Plan',
            }}
          />
          <Stack.Screen
            name="log"
            options={{
              title: 'Reflect & Save',
            }}
          />
          <Stack.Screen
            name="history"
            options={{
              title: 'History',
            }}
          />
          <Stack.Screen
            name="session/[id]"
            options={{
              title: 'Session Details',
            }}
          />
        </Stack>
      </PaperProvider>
    </SafeAreaProvider>
  );
}

