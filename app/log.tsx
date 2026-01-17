import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme, TextInput, Card } from 'react-native-paper';
import { useRouter } from 'expo-router';
import {
  ScreenWrapper,
  ProgressIndicator,
  NavigationButtons,
  ErrorMessage,
} from '../src/components';
import { useAppStore } from '../src/store/useAppStore';
import { getEmotionById } from '../src/data/emotionsGrid';

export default function LogScreen() {
  const router = useRouter();
  const theme = useTheme();
  const saveSession = useAppStore((state) => state.saveSession);
  const resetFlow = useAppStore((state) => state.resetFlow);
  const needs = useAppStore((state) => state.needs);
  const selectedEmotionIds = useAppStore((state) => state.flow.selectedEmotionIds);
  const selectedNeedIds = useAppStore((state) => state.flow.selectedNeedIds);

  const [reflection, setReflection] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get selected emotions from the grid data
  const selectedEmotions = selectedEmotionIds
    .map((id) => getEmotionById(id))
    .filter((e) => e !== undefined);
  const selectedNeeds = needs.filter((n) => selectedNeedIds.includes(n.id));

  const handleSave = async () => {
    setLoading(true);
    setError(null);

    try {
      await saveSession(reflection.trim() || undefined);
      resetFlow();
      router.replace('/history');
    } catch (err) {
      setError('Failed to save session. Please try again.');
      setLoading(false);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper keyboardAvoiding>
      <ProgressIndicator currentStep={5} totalSteps={5} />

      <Text
        variant="titleLarge"
        style={[styles.title, { color: theme.colors.onBackground }]}
        accessibilityRole="header"
      >
        Reflect & Save
      </Text>

      <Text
        variant="bodyMedium"
        style={[styles.instruction, { color: theme.colors.onSurfaceVariant }]}
      >
        Take a moment to reflect on this session. Your notes are private and will be saved with your session.
      </Text>

      {/* Session Summary */}
      <Card style={[styles.summaryCard, { backgroundColor: theme.colors.surfaceVariant }]}>
        <Card.Content>
          <Text variant="labelMedium" style={[styles.summaryLabel, { color: theme.colors.onSurfaceVariant }]}>
            SESSION SUMMARY
          </Text>
          <View style={styles.summaryRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Emotions:
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
              {selectedEmotions.map((e) => e?.label).join(', ')}
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              Needs:
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurface, flex: 1 }}>
              {selectedNeeds.map((n) => n.label).join(', ')}
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Reflection Input */}
      <Text variant="labelLarge" style={[styles.reflectionLabel, { color: theme.colors.onBackground }]}>
        Quick Reflection (optional)
      </Text>
      <TextInput
        mode="outlined"
        placeholder="What stood out to you? How are you feeling now?"
        value={reflection}
        onChangeText={setReflection}
        multiline
        numberOfLines={4}
        style={styles.textInput}
        outlineStyle={{ borderRadius: 12 }}
        accessibilityLabel="Reflection notes"
        accessibilityHint="Optional text field for your reflections"
      />

      <NavigationButtons
        onBack={handleBack}
        onNext={handleSave}
        nextLabel="Save Session"
        loading={loading}
      />

      <ErrorMessage message={error} onDismiss={() => setError(null)} />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  instruction: {
    marginBottom: 24,
  },
  summaryCard: {
    borderRadius: 16,
    marginBottom: 24,
  },
  summaryLabel: {
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  reflectionLabel: {
    marginBottom: 8,
  },
  textInput: {
    minHeight: 120,
  },
});
