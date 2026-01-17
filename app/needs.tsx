import React, { useState, useCallback, useMemo } from 'react';
import { View, StyleSheet, ScrollView, Platform } from 'react-native';
import { Text, useTheme, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ProgressIndicator,
  NavigationButtons,
  ErrorMessage,
  ScreenWrapper,
} from '../src/components';
import { NeedCard } from '../src/components/NeedCard';
import { useAppStore } from '../src/store/useAppStore';
import { NEEDS, type NeedId } from '../src/data/needs';
import { getNeedLinksForEmotion } from '../src/data/emotionNeedMap';
import { EMOTIONS, type EmotionItem } from '../src/data/emotions-and-definitions';

type EmotionWithNeeds = {
  emotion: EmotionItem;
  needLinks: Array<{
    needId: NeedId;
    weight: number;
    need: typeof NEEDS[0];
  }>;
};

export default function NeedsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const selectedEmotionIds = useAppStore((state) => state.flow.selectedEmotionIds);
  const selectedNeedIds = useAppStore((state) => state.flow.selectedNeedIds);
  const setSelectedNeeds = useAppStore((state) => state.setSelectedNeeds);

  const [error, setError] = useState<string | null>(null);

  // Get selected emotions as EmotionItem objects
  // IDs are normalized (lowercase, spaces to dashes) from moodMeter.ts
  const selectedEmotions = useMemo(() => {
    // Normalize function to match ID format from moodMeter.ts
    const normalizeId = (str: string) => str.toLowerCase().replace(/\s+/g, '-');
    
    return selectedEmotionIds
      .map((idOrLabel) => {
        // Try to find by normalized ID match (stored IDs are normalized)
        const emotion = EMOTIONS.find((e) => {
          const normalizedLabel = normalizeId(e.label);
          const normalizedId = normalizeId(idOrLabel);
          return normalizedLabel === normalizedId || e.label === idOrLabel;
        });
        return emotion;
      })
      .filter((e): e is EmotionItem => e !== undefined);
  }, [selectedEmotionIds]);

  // Group needs by emotion with sorted links
  const emotionsWithNeeds = useMemo<EmotionWithNeeds[]>(() => {
    return selectedEmotions.map((emotion) => {
      const { links } = getNeedLinksForEmotion(emotion);
      
      // Sort by weight descending
      const sortedLinks = [...links].sort((a, b) => b.weight - a.weight);
      
      // Resolve needId to Need object
      const needLinks = sortedLinks
        .map((link) => {
          const need = NEEDS.find((n) => n.id === link.needId);
          if (!need) {
            console.warn(`Need not found for ID: ${link.needId}`);
            return null;
          }
          return {
            needId: link.needId,
            weight: link.weight,
            need,
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null);

      return {
        emotion,
        needLinks,
      };
    });
  }, [selectedEmotions]);

  const handleSelectNeed = useCallback(
    (needId: NeedId) => {
      // For now, allow single selection (can extend to multiple later)
      setSelectedNeeds([needId]);
      setError(null);
      // Navigate to next step immediately
      router.push('/behaviors');
    },
    [setSelectedNeeds, router]
  );

  const handleBack = () => {
    router.back();
  };

  // Empty state if no emotions selected
  if (selectedEmotions.length === 0) {
    return (
      <ScreenWrapper>
        <ProgressIndicator currentStep={2} totalSteps={5} />
        <View style={styles.emptyContainer}>
          <Text
            variant="titleLarge"
            style={[styles.emptyTitle, { color: theme.colors.onBackground }]}
          >
            No emotions selected
          </Text>
          <Text
            variant="bodyMedium"
            style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}
          >
            Please select 1-3 emotions to see relevant needs.
          </Text>
          <Button
            mode="contained"
            onPress={() => router.push('/emotions')}
            style={styles.emptyButton}
          >
            Go to Mood Grid
          </Button>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ProgressIndicator currentStep={2} totalSteps={5} />

        <Text
          variant="titleLarge"
          style={[styles.title, { color: theme.colors.onBackground }]}
          accessibilityRole="header"
        >
          What might you need right now?
        </Text>

        <Text
          variant="bodyMedium"
          style={[styles.instruction, { color: theme.colors.onSurfaceVariant }]}
        >
          Based on your selected emotions, these needs may be relevant. Tap a card to select.
        </Text>

        {/* Render one section per emotion */}
        {emotionsWithNeeds.map(({ emotion, needLinks }, emotionIndex) => (
          <View key={`emotion-${emotionIndex}`} style={styles.section}>
            <Text
              variant="labelLarge"
              style={[styles.sectionLabel, { color: theme.colors.primary }]}
            >
              Needs related to: {emotion.label}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsContainer}
              style={styles.cardsScroll}
            >
              {needLinks.map(({ needId, weight, need }, index) => (
                <NeedCard
                  key={needId}
                  need={need}
                  weight={weight}
                  rank={index + 1} // 1-based rank: 1 = Most Likely, 2 = Likely, 3+ = Less Likely
                  selected={selectedNeedIds.includes(needId)}
                  onPress={() => handleSelectNeed(needId)}
                  disabled={false}
                />
              ))}
            </ScrollView>
          </View>
        ))}

        <NavigationButtons
          onBack={handleBack}
          onNext={() => router.push('/behaviors')}
          nextDisabled={selectedNeedIds.length === 0}
        />

        <ErrorMessage message={error} onDismiss={() => setError(null)} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    marginTop: 8,
    marginBottom: 8,
    fontWeight: '700',
    textAlign: 'center',
  },
  instruction: {
    textAlign: 'center',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
    alignItems: 'center',
  },
  sectionLabel: {
    marginBottom: 12,
    fontWeight: '600',
    textAlign: 'center',
    width: '100%',
  },
  cardsScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
    width: '100%',
  },
  cardsContainer: {
    gap: 12,
    paddingHorizontal: 16,
    paddingRight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '100%',
    ...Platform.select({
      web: {
        display: 'flex',
        flexWrap: 'nowrap',
      } as any,
    }),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    minHeight: 300,
  },
  emptyTitle: {
    marginBottom: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginBottom: 24,
  },
  emptyButton: {
    marginTop: 8,
  },
});

