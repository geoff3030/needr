import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme, Card, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { ScreenWrapper, ProgressIndicator, NavigationButtons } from '../src/components';
import { useAppStore } from '../src/store/useAppStore';

export default function PlanScreen() {
  const router = useRouter();
  const theme = useTheme();
  const behaviors = useAppStore((state) => state.behaviors);
  const skills = useAppStore((state) => state.skills);
  const habits = useAppStore((state) => state.habits);
  const chosenBehaviorId = useAppStore((state) => state.flow.chosenBehaviorId);
  const suggestedSkillId = useAppStore((state) => state.flow.suggestedSkillId);
  const suggestedHabitId = useAppStore((state) => state.flow.suggestedHabitId);

  const chosenBehavior = behaviors.find((b) => b.id === chosenBehaviorId);
  const suggestedSkill = skills.find((s) => s.id === suggestedSkillId);
  const suggestedHabit = habits.find((h) => h.id === suggestedHabitId);

  const handleNext = () => {
    router.push('/log');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper>
      <ProgressIndicator currentStep={4} totalSteps={5} />

      <Text
        variant="titleLarge"
        style={[styles.title, { color: theme.colors.onBackground }]}
        accessibilityRole="header"
      >
        Your Personalized Plan
      </Text>

      <Text
        variant="bodyMedium"
        style={[styles.instruction, { color: theme.colors.onSurfaceVariant }]}
      >
        Based on your needs and chosen behavior, here's a micro-skill and micro-habit to support you.
      </Text>

      {/* Chosen Behavior */}
      {chosenBehavior && (
        <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Text variant="labelMedium" style={{ color: theme.colors.primary }}>
                YOUR CHOSEN BEHAVIOR
              </Text>
            </View>
            <Text variant="titleMedium" style={[styles.itemTitle, { color: theme.colors.onPrimaryContainer }]}>
              {chosenBehavior.label}
            </Text>
            {chosenBehavior.description && (
              <Text variant="bodyMedium" style={{ color: theme.colors.onPrimaryContainer }}>
                {chosenBehavior.description}
              </Text>
            )}
          </Card.Content>
        </Card>
      )}

      {/* Suggested Skill */}
      {suggestedSkill && (
        <Card style={[styles.card, { backgroundColor: theme.colors.secondaryContainer }]}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Text variant="labelMedium" style={{ color: theme.colors.secondary }}>
                MICRO-SKILL TO TRY NOW
              </Text>
              {suggestedSkill.durationMinutes && (
                <Text variant="labelSmall" style={{ color: theme.colors.onSecondaryContainer }}>
                  ~{suggestedSkill.durationMinutes} min
                </Text>
              )}
            </View>
            <Text variant="titleMedium" style={[styles.itemTitle, { color: theme.colors.onSecondaryContainer }]}>
              {suggestedSkill.label}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSecondaryContainer }}>
              {suggestedSkill.description}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Suggested Habit */}
      {suggestedHabit && (
        <Card style={[styles.card, { backgroundColor: theme.colors.tertiaryContainer }]}>
          <Card.Content>
            <View style={styles.cardHeader}>
              <Text variant="labelMedium" style={{ color: theme.colors.tertiary }}>
                MICRO-HABIT TO BUILD
              </Text>
              {suggestedHabit.frequency && (
                <Text variant="labelSmall" style={{ color: theme.colors.onTertiaryContainer }}>
                  {suggestedHabit.frequency}
                </Text>
              )}
            </View>
            <Text variant="titleMedium" style={[styles.itemTitle, { color: theme.colors.onTertiaryContainer }]}>
              {suggestedHabit.label}
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onTertiaryContainer }}>
              {suggestedHabit.description}
            </Text>
          </Card.Content>
        </Card>
      )}

      {(!suggestedSkill || !suggestedHabit) && (
        <Card style={[styles.card, { backgroundColor: theme.colors.errorContainer }]}>
          <Card.Content>
            <Text variant="bodyMedium" style={{ color: theme.colors.onErrorContainer }}>
              We couldn't find matching suggestions. Try selecting different needs or behaviors.
            </Text>
          </Card.Content>
        </Card>
      )}

      <NavigationButtons
        onBack={handleBack}
        onNext={handleNext}
        nextLabel="Continue to Reflect"
        nextDisabled={!suggestedSkill || !suggestedHabit}
      />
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
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
});

