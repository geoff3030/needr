import React, { useMemo, useState, useCallback, useEffect, useRef } from 'react';
import { Animated, View, StyleSheet, Platform, ScrollView, useWindowDimensions } from 'react-native';
import { Text, useTheme, Chip } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ProgressIndicator,
  NavigationButtons,
  ErrorMessage,
  EmotionPopup,
  MoodMeterGrid,
  QuadrantSelector,
  QuadrantEmotionGrid,
  QuadrantInfoPanel,
  SelectedEmotionsPanel,
} from '../src/components';
import { useAppStore } from '../src/store/useAppStore';
import { getMoodDataById } from '../src/data/moodMeter';
import type { MoodData, Quadrant } from '../src/data/moodMeter';

const MAX_EMOTIONS = 3;
type Anchor = { x: number; y: number };

export default function EmotionsScreen() {
  const router = useRouter();
  const theme = useTheme();
  // react-native Platform typing in this repo doesn't include "web" even though we run on web.
  const isWeb = Platform.OS === ('web' as any);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const isDesktopWeb = isWeb && windowWidth >= 900 && windowHeight >= 900;

  // Local state for selections
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeQuadrant, setActiveQuadrant] = useState<Quadrant | null>(null);
  const transition = useRef(new Animated.Value(0)).current; // 0 = quadrant picker, 1 = grid
  const [hoveredEmotion, setHoveredEmotion] = useState<MoodData | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Popup state - using MoodData for the new grid
  const [popoverEmotion, setPopoverEmotion] = useState<MoodData | null>(null);
  const [popoverVisible, setPopoverVisible] = useState(false);
  const [popoverAnchor, setPopoverAnchor] = useState<Anchor | undefined>(undefined);

  // Hover intent timers (web): reduces flicker + gives “roll-over” feel
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoveringPopupRef = useRef(false);

  // Store actions
  const setSelectedEmotions = useAppStore((state) => state.setSelectedEmotions);

  // Handle emotion selection
  const handleSelectEmotion = useCallback(
    (emotion: MoodData) => {
      const isSelected = selectedIds.includes(emotion.id);

      if (isSelected) {
        setSelectedIds((prev) => prev.filter((id) => id !== emotion.id));
        setError(null);
      } else {
        if (selectedIds.length >= MAX_EMOTIONS) {
          setError(`You can select up to ${MAX_EMOTIONS} emotions. Tap one to deselect it.`);
          return;
        }
        setSelectedIds((prev) => [...prev, emotion.id]);
        setError(null);
      }
    },
    [selectedIds]
  );

  const clearHoverTimers = useCallback(() => {
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  // Handle showing popup (web hover + focus)
  const handleShowPopover = useCallback(
    (emotion: MoodData, position?: Anchor) => {
      clearHoverTimers();

      // If already open, update immediately (prevents “transparent while moving” feel)
      if (popoverVisible) {
        setPopoverEmotion(emotion);
        if (position) setPopoverAnchor(position);
        return;
      }

      showTimerRef.current = setTimeout(() => {
        setPopoverEmotion(emotion);
        if (position) setPopoverAnchor(position);
        setPopoverVisible(true);
      }, isWeb ? 120 : 0);
    },
    [clearHoverTimers, popoverVisible]
  );

  // Handle hiding popup (web hover out)
  const handleHidePopover = useCallback(() => {
    clearHoverTimers();

    // On mobile we explicitly dismiss via tap outside / close.
    if (!isWeb) {
      setPopoverVisible(false);
      return;
    }

    hideTimerRef.current = setTimeout(() => {
      if (!hoveringPopupRef.current) {
        setPopoverVisible(false);
      }
    }, 200);
  }, [clearHoverTimers]);

  // Called by EmotionPopup on web to keep popover open when cursor rolls onto it
  const handlePopupHoverChange = useCallback(
    (hovering: boolean) => {
      hoveringPopupRef.current = hovering;
      if (hovering) {
        if (hideTimerRef.current) {
          clearTimeout(hideTimerRef.current);
          hideTimerRef.current = null;
        }
      } else {
        handleHidePopover();
      }
    },
    [handleHidePopover]
  );

  // Remove selected emotion
  const handleRemoveEmotion = useCallback((id: string) => {
    setSelectedIds((prev) => prev.filter((eid) => eid !== id));
  }, []);

  // Navigation
  const handleNext = () => {
    setSelectedEmotions(selectedIds);
    router.push('/needs');
  };

  const handleBack = () => {
    router.back();
  };

  // Get selected emotion objects for display
  const selectedEmotions = selectedIds
    .map((id) => getMoodDataById(id))
    .filter((e): e is MoodData => e !== undefined);

  const selectedCountsByQuadrant = useMemo(() => {
    const counts: Partial<Record<Quadrant, number>> = {};
    selectedEmotions.forEach((e) => {
      counts[e.quadrant] = (counts[e.quadrant] ?? 0) + 1;
    });
    return counts;
  }, [selectedEmotions]);

  // Desktop web: fixed 720x720 quadrant selector -> 7x7 grid (no scroll in the picker)
  if (isDesktopWeb) {
    // Animate between quadrant picker and emotion grid
    useEffect(() => {
      Animated.timing(transition, {
        toValue: activeQuadrant ? 1 : 0,
        duration: 180,
        useNativeDriver: true,
      }).start();
    }, [activeQuadrant, transition]);

    const pickerOpacity = transition.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
    const gridOpacity = transition.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
    const pickerScale = transition.interpolate({ inputRange: [0, 1], outputRange: [1, 0.98] });
    const gridScale = transition.interpolate({ inputRange: [0, 1], outputRange: [0.98, 1] });

    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: theme.colors.background }]}
        edges={['left', 'right']}
      >
        <View style={[styles.webRoot]}>
          <ProgressIndicator currentStep={1} totalSteps={5} />

          <Text
            variant="headlineSmall"
            style={[styles.title, { color: theme.colors.onBackground }]}
            accessibilityRole="header"
          >
            How are you feeling now?
          </Text>

          <Text
            variant="bodyMedium"
            style={[styles.instruction, { color: theme.colors.onSurfaceVariant }]}
          >
            Click a quadrant, then select up to {MAX_EMOTIONS} emotions.
          </Text>

          {/* Desktop: grid left, selections right (grid never shifts) */}
          {/* Back row (outside the grid/panel; reserved height so nothing shifts) */}
          <View style={styles.desktopTopRow}>
            <View style={styles.desktopTopRowInner}>
              <View style={styles.desktopBackRow}>
                {!!activeQuadrant ? (
                  <Animated.View style={{ opacity: gridOpacity, transform: [{ scale: gridScale }] }}>
                    <View style={styles.desktopBackButton}>
                      <Text
                        variant="labelLarge"
                        style={[styles.desktopBackText, { color: theme.colors.onSurface }]}
                        onPress={() => setActiveQuadrant(null)}
                        accessibilityRole="button"
                        accessibilityLabel="Back to quadrant selection"
                      >
                        Back
                      </Text>
                    </View>
                  </Animated.View>
                ) : (
                  <View />
                )}
              </View>
            </View>
          </View>

          {/* Grid + Right Panel row (panel must match grid height exactly) */}
          <View style={styles.desktopRow}>
            <View style={styles.desktopViewport}>
              {/* Quadrant selector (Screen 1) */}
              {!activeQuadrant && (
                <Animated.View
                  style={[styles.absoluteFill, { opacity: pickerOpacity, transform: [{ scale: pickerScale }] }]}
                >
                  <QuadrantSelector
                    onSelectQuadrant={(q) => setActiveQuadrant(q)}
                    selectedCounts={selectedCountsByQuadrant}
                  />
                </Animated.View>
              )}

              {/* Emotion grid (Screen 2) */}
              {!!activeQuadrant && (
                <Animated.View
                  style={[styles.absoluteFill, { opacity: gridOpacity, transform: [{ scale: gridScale }] }]}
                >
                  <QuadrantEmotionGrid
                    quadrant={activeQuadrant}
                    selectedIds={selectedIds}
                    maxSelections={MAX_EMOTIONS}
                    onSelectEmotion={handleSelectEmotion}
                      onShowPopover={(emotion) => {
                        // Desktop: no popup. Instead, stream details into the right panel.
                        if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
                        hoverTimerRef.current = setTimeout(() => setHoveredEmotion(emotion), 40);
                      }}
                      onHidePopover={() => {
                        if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
                        hoverTimerRef.current = setTimeout(() => setHoveredEmotion(null), 120);
                      }}
                  />
                </Animated.View>
              )}
            </View>

            {/* Right panel: Screen 1 shows quadrant meanings; Screen 2 shows selected near bottom */}
            {!activeQuadrant ? (
              <QuadrantInfoPanel />
            ) : (
              <SelectedEmotionsPanel
                hoveredEmotion={hoveredEmotion}
                selectedEmotions={selectedEmotions}
                maxSelections={MAX_EMOTIONS}
                onRemove={handleRemoveEmotion}
              />
            )}
          </View>

          <NavigationButtons
            onBack={handleBack}
            onNext={handleNext}
            nextDisabled={selectedIds.length === 0}
            showBack={false}
          />
        </View>

        {/* Desktop web: no popup (details go to right panel instead) */}

        <ErrorMessage message={error} onDismiss={() => setError(null)} />
      </SafeAreaView>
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
        {/* Progress */}
        <ProgressIndicator currentStep={1} totalSteps={5} />

        {/* Title */}
        <Text
          variant="headlineSmall"
          style={[styles.title, { color: theme.colors.onBackground }]}
          accessibilityRole="header"
        >
          How are you feeling now?
        </Text>

        {/* Instructions */}
        <Text
          variant="bodyMedium"
          style={[styles.instruction, { color: theme.colors.onSurfaceVariant }]}
        >
          {isWeb
            ? `Hover or focus on tiles to explore. Click to select up to ${MAX_EMOTIONS}.`
            : `Tap tiles to explore. Tap again or double-tap to select up to ${MAX_EMOTIONS}.`}
        </Text>

        {/* Selected emotions pills */}
        {selectedEmotions.length > 0 && (
          <View style={styles.selectedContainer}>
            <Text
              variant="labelMedium"
              style={[styles.selectedLabel, { color: theme.colors.primary }]}
            >
              Selected ({selectedEmotions.length}/{MAX_EMOTIONS}):
            </Text>
            <View style={styles.selectedChips}>
              {selectedEmotions.map((emotion) => (
                <Chip
                  key={emotion.id}
                  onClose={() => handleRemoveEmotion(emotion.id)}
                  style={styles.selectedChip}
                  textStyle={styles.selectedChipText}
                  mode="outlined"
                  compact
                >
                  {emotion.label}
                </Chip>
              ))}
            </View>
          </View>
        )}

        {/* Four 7×7 Quadrants Mood Meter Grid */}
        <MoodMeterGrid
          selectedIds={selectedIds}
          maxSelections={MAX_EMOTIONS}
          onSelect={handleSelectEmotion}
          onShowPopover={(emotion, position) => handleShowPopover(emotion, position)}
          onHidePopover={handleHidePopover}
        />

        {/* Navigation */}
        <NavigationButtons
          onBack={handleBack}
          onNext={handleNext}
          nextDisabled={selectedIds.length === 0}
          showBack={false}
        />
      </ScrollView>

      {/* Solid Emotion Popup */}
      <EmotionPopup
        emotion={popoverEmotion}
        visible={popoverVisible}
        anchor={popoverAnchor}
        onDismiss={handleHidePopover}
        onHoverChange={handlePopupHoverChange}
      />

      {/* Error message */}
      <ErrorMessage message={error} onDismiss={() => setError(null)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  webRoot: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    paddingBottom: 24,
  },
  desktopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    marginTop: 8,
  },
  desktopTopRow: {
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  desktopTopRowInner: {
    width: 720 + 16 + 250, // grid + gap + panel (panel max width)
    alignItems: 'flex-start',
  },
  desktopViewport: {
    width: 720,
    height: 720,
    position: 'relative',
  },
  desktopBackRow: {
    width: 720,
    height: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  desktopBackButton: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  desktopBackText: {
    fontWeight: '700',
  },
  absoluteFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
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
    marginBottom: 16,
  },
  selectedContainer: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  selectedLabel: {
    marginBottom: 8,
    fontWeight: '600',
  },
  selectedChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectedChip: {
    height: 32,
  },
  selectedChipText: {
    fontSize: 13,
  },
});
