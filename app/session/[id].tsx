import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme, Card, Button, Divider } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ScreenWrapper } from '../../src/components';
import { useAppStore } from '../../src/store/useAppStore';
import { getEmotionById } from '../../src/data/emotionsGrid';
import { colorZoneColors } from '../../src/theme';

export default function SessionDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const isDark = theme.dark;

  const getSessionById = useAppStore((state) => state.getSessionById);
  const needs = useAppStore((state) => state.needs);
  const behaviors = useAppStore((state) => state.behaviors);
  const skills = useAppStore((state) => state.skills);
  const habits = useAppStore((state) => state.habits);

  const session = getSessionById(id || '');

  if (!session) {
    return (
      <ScreenWrapper>
        <View style={styles.notFound}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            Session not found
          </Text>
          <Button mode="contained" onPress={() => router.back()} style={styles.backButton}>
            Go Back
          </Button>
        </View>
      </ScreenWrapper>
    );
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  // Get data from new emotion format
  const selectedEmotions = session.selectedEmotionIds
    .map((id) => getEmotionById(id))
    .filter((e) => e !== undefined);
  const selectedNeeds = needs.filter((n) => session.selectedNeedIds.includes(n.id));
  const chosenBehavior = behaviors.find((b) => b.id === session.chosenBehaviorId);
  const suggestedSkill = skills.find((s) => s.id === session.suggestedSkillId);
  const suggestedHabit = habits.find((h) => h.id === session.suggestedHabitId);

  return (
    <ScreenWrapper>
      <Text variant="labelLarge" style={[styles.date, { color: theme.colors.onSurfaceVariant }]}>
        {formatDate(session.timestamp)}
      </Text>

      {/* Emotions */}
      <Card style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]}>
        <Card.Content>
          <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
            EMOTIONS
          </Text>
          <View style={styles.tagContainer}>
            {selectedEmotions.map((emotion) => {
              if (!emotion) return null;
              const zoneColors = colorZoneColors[emotion.colorZone][isDark ? 'dark' : 'light'];
              return (
                <View
                  key={emotion.id}
                  style={[styles.tag, { backgroundColor: zoneColors.background, borderColor: zoneColors.border }]}
                >
                  <Text variant="bodyMedium" style={{ color: zoneColors.text }}>
                    {emotion.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </Card.Content>
      </Card>

      {/* Needs */}
      <Card style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }]}>
        <Card.Content>
          <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
            NEEDS
          </Text>
          <View style={styles.tagContainer}>
            {selectedNeeds.map((need) => (
              <View
                key={need.id}
                style={[styles.tag, { backgroundColor: theme.colors.secondaryContainer }]}
              >
                <Text variant="bodyMedium" style={{ color: theme.colors.onSecondaryContainer }}>
                  {need.label}
                </Text>
              </View>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Chosen Behavior */}
      {chosenBehavior && (
        <Card style={[styles.card, { backgroundColor: theme.colors.primaryContainer }]}>
          <Card.Content>
            <Text variant="labelMedium" style={[styles.label, { color: theme.colors.primary }]}>
              CHOSEN BEHAVIOR
            </Text>
            <Text variant="titleSmall" style={{ color: theme.colors.onPrimaryContainer }}>
              {chosenBehavior.label}
            </Text>
            {chosenBehavior.description && (
              <Text variant="bodySmall" style={{ color: theme.colors.onPrimaryContainer, marginTop: 4 }}>
                {chosenBehavior.description}
              </Text>
            )}
          </Card.Content>
        </Card>
      )}

      {/* Skill */}
      {suggestedSkill && (
        <Card style={[styles.card, { backgroundColor: theme.colors.secondaryContainer }]}>
          <Card.Content>
            <Text variant="labelMedium" style={[styles.label, { color: theme.colors.secondary }]}>
              MICRO-SKILL
            </Text>
            <Text variant="titleSmall" style={{ color: theme.colors.onSecondaryContainer }}>
              {suggestedSkill.label}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSecondaryContainer, marginTop: 4 }}>
              {suggestedSkill.description}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Habit */}
      {suggestedHabit && (
        <Card style={[styles.card, { backgroundColor: theme.colors.tertiaryContainer }]}>
          <Card.Content>
            <Text variant="labelMedium" style={[styles.label, { color: theme.colors.tertiary }]}>
              MICRO-HABIT
            </Text>
            <Text variant="titleSmall" style={{ color: theme.colors.onTertiaryContainer }}>
              {suggestedHabit.label}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onTertiaryContainer, marginTop: 4 }}>
              {suggestedHabit.description}
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Reflection */}
      {session.reflection && (
        <>
          <Divider style={styles.divider} />
          <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
            <Card.Content>
              <Text variant="labelMedium" style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
                YOUR REFLECTION
              </Text>
              <Text
                variant="bodyMedium"
                style={[styles.reflection, { color: theme.colors.onSurface }]}
              >
                "{session.reflection}"
              </Text>
            </Card.Content>
          </Card>
        </>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  date: {
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    borderRadius: 12,
    marginBottom: 12,
  },
  label: {
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  divider: {
    marginVertical: 8,
  },
  reflection: {
    fontStyle: 'italic',
    lineHeight: 22,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  backButton: {
    borderRadius: 12,
  },
});
