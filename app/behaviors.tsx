import React, { useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme, Card, Divider } from 'react-native-paper';
import { useRouter } from 'expo-router';
import {
  ScreenWrapper,
  ProgressIndicator,
  SelectableChip,
  NavigationButtons,
  ErrorMessage,
} from '../src/components';
import { useAppStore } from '../src/store/useAppStore';

export default function BehaviorsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const shortTermBehaviors = useAppStore((state) => state.flow.shortTermBehaviors);
  const longTermBehaviors = useAppStore((state) => state.flow.longTermBehaviors);
  const chosenBehaviorId = useAppStore((state) => state.flow.chosenBehaviorId);
  const setChosenBehavior = useAppStore((state) => state.setChosenBehavior);

  const [error, setError] = useState<string | null>(null);

  const handleSelectBehavior = useCallback(
    (behaviorId: string) => {
      // Only allow selecting long-term supportive behaviors
      const isLongTerm = longTermBehaviors.some((b) => b.id === behaviorId);
      if (!isLongTerm) {
        setError('Select a long-term supportive behavior to try. Short-term behaviors are shown for awareness.');
        return;
      }
      setChosenBehavior(behaviorId);
      setError(null);
    },
    [longTermBehaviors, setChosenBehavior]
  );

  const handleNext = () => {
    router.push('/plan');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper>
      <ProgressIndicator currentStep={3} totalSteps={5} />

      <Text
        variant="titleLarge"
        style={[styles.title, { color: theme.colors.onBackground }]}
        accessibilityRole="header"
      >
        Behaviors
      </Text>

      <Text
        variant="bodyMedium"
        style={[styles.instruction, { color: theme.colors.onSurfaceVariant }]}
      >
        Behaviors people often use to try to meet needs. Choose one long-term supportive behavior to focus on.
      </Text>

      {/* Short-term relief behaviors */}
      <Card style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.cardTitle, { color: theme.colors.tertiary }]}>
            Short-term relief behaviors
          </Text>
          <Text
            variant="bodySmall"
            style={[styles.cardSubtitle, { color: theme.colors.onSurfaceVariant }]}
          >
            Often reactive, can backfire. These are understandable patterns that may provide quick relief but have different outcomes long-term.
          </Text>
          <View style={styles.chipsContainer}>
            {shortTermBehaviors.length > 0 ? (
              shortTermBehaviors.map((behavior) => (
                <SelectableChip
                  key={behavior.id}
                  label={behavior.label}
                  selected={false}
                  onPress={() => handleSelectBehavior(behavior.id)}
                  accessibilityHint={behavior.description}
                />
              ))
            ) : (
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                No matching short-term behaviors found
              </Text>
            )}
          </View>
        </Card.Content>
      </Card>

      <Divider style={styles.divider} />

      {/* Long-term supportive behaviors */}
      <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
        <Card.Content>
          <Text variant="titleMedium" style={[styles.cardTitle, { color: theme.colors.primary }]}>
            Long-term supportive behaviors
          </Text>
          <Text
            variant="bodySmall"
            style={[styles.cardSubtitle, { color: theme.colors.onPrimaryContainer }]}
          >
            Skill-based, more sustainable. Select one to focus on.
          </Text>
          <View style={styles.chipsContainer}>
            {longTermBehaviors.length > 0 ? (
              longTermBehaviors.map((behavior) => (
                <SelectableChip
                  key={behavior.id}
                  label={behavior.label}
                  selected={chosenBehaviorId === behavior.id}
                  onPress={() => handleSelectBehavior(behavior.id)}
                  accessibilityHint={behavior.description}
                />
              ))
            ) : (
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                No matching long-term behaviors found
              </Text>
            )}
          </View>
        </Card.Content>
      </Card>

      <NavigationButtons
        onBack={handleBack}
        onNext={handleNext}
        nextDisabled={!chosenBehaviorId}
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
  card: {
    borderRadius: 16,
    marginBottom: 8,
  },
  cardTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  cardSubtitle: {
    marginBottom: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  divider: {
    marginVertical: 16,
  },
});

