import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme, Card } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../src/components';
import { useAppStore } from '../src/store/useAppStore';

export default function HomeScreen() {
  const router = useRouter();
  const theme = useTheme();
  const resetFlow = useAppStore((state) => state.resetFlow);
  const historyCount = useAppStore((state) => state.history.length);

  const handleStartFlow = () => {
    resetFlow();
    router.push('/emotions');
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text
            variant="headlineLarge"
            style={[styles.title, { color: theme.colors.primary }]}
            accessibilityRole="header"
          >
            Welcome to{'\n'}Needs Navigator
          </Text>
          <Text
            variant="bodyLarge"
            style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
          >
            Explore your emotions, understand your needs, and discover supportive behaviors.
          </Text>
        </View>

        <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
          <Card.Content>
            <Text variant="titleMedium" style={{ color: theme.colors.onPrimaryContainer }}>
              How it works
            </Text>
            <View style={styles.steps}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                1. Identify how you're feeling
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                2. Explore what you might need
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                3. See behaviors people use
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                4. Get a personalized plan
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                5. Reflect and track progress
              </Text>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.actions}>
          <Button
            mode="contained"
            onPress={handleStartFlow}
            style={styles.primaryButton}
            contentStyle={styles.buttonContent}
            labelStyle={styles.buttonLabel}
            accessibilityLabel="Start new session"
            accessibilityHint="Begin exploring your emotions and needs"
          >
            Start New Session
          </Button>

          <Button
            mode="outlined"
            onPress={() => router.push('/history')}
            style={styles.secondaryButton}
            contentStyle={styles.buttonContent}
            accessibilityLabel={`View history, ${historyCount} sessions`}
          >
            View History {historyCount > 0 && `(${historyCount})`}
          </Button>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  hero: {
    marginBottom: 32,
  },
  title: {
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 24,
  },
  card: {
    marginBottom: 32,
    borderRadius: 16,
  },
  steps: {
    marginTop: 12,
    gap: 8,
  },
  actions: {
    gap: 12,
  },
  primaryButton: {
    borderRadius: 12,
  },
  secondaryButton: {
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});

