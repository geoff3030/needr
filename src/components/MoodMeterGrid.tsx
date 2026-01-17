import React, { useMemo } from 'react';
import { View, StyleSheet, useWindowDimensions, Platform, ScrollView } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { MoodTile } from './MoodTile';
import { getMoodDataByQuadrant, MoodData, type Quadrant } from '../data/moodMeter';

interface MoodMeterGridProps {
  selectedIds: string[];
  maxSelections: number;
  onSelect: (emotion: MoodData) => void;
  onShowPopover: (emotion: MoodData, position: { x: number; y: number }) => void;
  onHidePopover: () => void;
}

const TILE_SIZE = 100;
const SPACING = 2;
const QUADRANT_SPACING = 16; // Space between quadrants
const GRID_SIZE = 7; // 7x7 per quadrant

const quadrantLabels: Record<Quadrant, { title: string; color: string }> = {
  'high_unpleasant': { title: 'High Energy Unpleasant', color: '#ef5350' },
  'high_pleasant': { title: 'High Energy Pleasant', color: '#fdd835' },
  'low_unpleasant': { title: 'Low Energy Unpleasant', color: '#42a5f5' },
  'low_pleasant': { title: 'Low Energy Pleasant', color: '#66bb6a' },
};

export function MoodMeterGrid({
  selectedIds,
  maxSelections,
  onSelect,
  onShowPopover,
  onHidePopover,
}: MoodMeterGridProps) {
  const theme = useTheme();
  const { width: viewportWidth } = useWindowDimensions();

  const quadrantData = useMemo(() => getMoodDataByQuadrant(), []);
  const isDisabled = selectedIds.length >= maxSelections;

  // Calculate quadrant grid dimensions
  const quadrantWidth = GRID_SIZE * TILE_SIZE + (GRID_SIZE - 1) * SPACING;
  const quadrantHeight = GRID_SIZE * TILE_SIZE + (GRID_SIZE - 1) * SPACING;

  // Calculate total grid width (2 columns of quadrants + spacing)
  const totalWidth = quadrantWidth * 2 + QUADRANT_SPACING;
  const totalHeight = quadrantHeight * 2 + QUADRANT_SPACING;

  const needsScroll = viewportWidth < totalWidth + 32;

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal={needsScroll}
        showsHorizontalScrollIndicator={needsScroll}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View
          style={[
            styles.quadrantsContainer,
            {
              width: totalWidth,
              minHeight: totalHeight,
            },
          ]}
        >
          {/* Top Row */}
          <View style={styles.quadrantsRow}>
            {/* High Energy Unpleasant (Red) - Top Left */}
            <View style={styles.quadrant}>
              <Text
                variant="labelMedium"
                style={[
                  styles.quadrantLabel,
                  { color: quadrantLabels['high_unpleasant'].color },
                ]}
              >
                {quadrantLabels['high_unpleasant'].title}
              </Text>
              <View
                style={[
                  styles.quadrantGrid,
                  {
                    width: quadrantWidth,
                    height: quadrantHeight,
                  },
                ]}
              >
                {quadrantData['high_unpleasant'].map((emotion) => (
                  <MoodTile
                    key={emotion.id}
                    emotion={emotion}
                    selected={selectedIds.includes(emotion.id)}
                    disabled={isDisabled && !selectedIds.includes(emotion.id)}
                    onSelect={onSelect}
                    onShowPopover={onShowPopover}
                    onHidePopover={onHidePopover}
                    tileSize={TILE_SIZE}
                    style={{
                      position: 'absolute',
                      left: emotion.quadrantCol * (TILE_SIZE + SPACING),
                      top: emotion.quadrantRow * (TILE_SIZE + SPACING),
                    }}
                  />
                ))}
              </View>
            </View>

            {/* High Energy Pleasant (Yellow) - Top Right */}
            <View style={styles.quadrant}>
              <Text
                variant="labelMedium"
                style={[
                  styles.quadrantLabel,
                  { color: quadrantLabels['high_pleasant'].color },
                ]}
              >
                {quadrantLabels['high_pleasant'].title}
              </Text>
              <View
                style={[
                  styles.quadrantGrid,
                  {
                    width: quadrantWidth,
                    height: quadrantHeight,
                  },
                ]}
              >
                {quadrantData['high_pleasant'].map((emotion) => (
                  <MoodTile
                    key={emotion.id}
                    emotion={emotion}
                    selected={selectedIds.includes(emotion.id)}
                    disabled={isDisabled && !selectedIds.includes(emotion.id)}
                    onSelect={onSelect}
                    onShowPopover={onShowPopover}
                    onHidePopover={onHidePopover}
                    tileSize={TILE_SIZE}
                    style={{
                      position: 'absolute',
                      left: emotion.quadrantCol * (TILE_SIZE + SPACING),
                      top: emotion.quadrantRow * (TILE_SIZE + SPACING),
                    }}
                  />
                ))}
              </View>
            </View>
          </View>

          {/* Bottom Row */}
          <View style={styles.quadrantsRow}>
            {/* Low Energy Unpleasant (Blue) - Bottom Left */}
            <View style={styles.quadrant}>
              <Text
                variant="labelMedium"
                style={[
                  styles.quadrantLabel,
                  { color: quadrantLabels['low_unpleasant'].color },
                ]}
              >
                {quadrantLabels['low_unpleasant'].title}
              </Text>
              <View
                style={[
                  styles.quadrantGrid,
                  {
                    width: quadrantWidth,
                    height: quadrantHeight,
                  },
                ]}
              >
                {quadrantData['low_unpleasant'].map((emotion) => (
                  <MoodTile
                    key={emotion.id}
                    emotion={emotion}
                    selected={selectedIds.includes(emotion.id)}
                    disabled={isDisabled && !selectedIds.includes(emotion.id)}
                    onSelect={onSelect}
                    onShowPopover={onShowPopover}
                    onHidePopover={onHidePopover}
                    tileSize={TILE_SIZE}
                    style={{
                      position: 'absolute',
                      left: emotion.quadrantCol * (TILE_SIZE + SPACING),
                      top: emotion.quadrantRow * (TILE_SIZE + SPACING),
                    }}
                  />
                ))}
              </View>
            </View>

            {/* Low Energy Pleasant (Green) - Bottom Right */}
            <View style={styles.quadrant}>
              <Text
                variant="labelMedium"
                style={[
                  styles.quadrantLabel,
                  { color: quadrantLabels['low_pleasant'].color },
                ]}
              >
                {quadrantLabels['low_pleasant'].title}
              </Text>
              <View
                style={[
                  styles.quadrantGrid,
                  {
                    width: quadrantWidth,
                    height: quadrantHeight,
                  },
                ]}
              >
                {quadrantData['low_pleasant'].map((emotion) => (
                  <MoodTile
                    key={emotion.id}
                    emotion={emotion}
                    selected={selectedIds.includes(emotion.id)}
                    disabled={isDisabled && !selectedIds.includes(emotion.id)}
                    onSelect={onSelect}
                    onShowPopover={onShowPopover}
                    onHidePopover={onHidePopover}
                    tileSize={TILE_SIZE}
                    style={{
                      position: 'absolute',
                      left: emotion.quadrantCol * (TILE_SIZE + SPACING),
                      top: emotion.quadrantRow * (TILE_SIZE + SPACING),
                    }}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 16,
  },
  scrollView: {
    flexGrow: 0,
  },
  scrollContent: {
    alignItems: 'center',
    padding: 16,
  },
  quadrantsContainer: {
    gap: QUADRANT_SPACING,
  },
  quadrantsRow: {
    flexDirection: 'row',
    gap: QUADRANT_SPACING,
  },
  quadrant: {
    gap: 8,
  },
  quadrantLabel: {
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  quadrantGrid: {
    position: 'relative',
  },
});
