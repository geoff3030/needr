import React from 'react';
import { View, StyleSheet, useWindowDimensions, Platform } from 'react-native';
import { Text, useTheme, Surface } from 'react-native-paper';
import { EmotionTile } from './EmotionTile';
import type { EmotionQuadrant, EmotionData } from '../data/emotionsGrid';
import { colorZoneColors } from '../theme';

interface EmotionGridProps {
  quadrant: EmotionQuadrant;
  selectedIds: string[];
  maxSelections: number;
  onSelect: (emotion: EmotionData) => void;
  onShowPopover: (emotion: EmotionData, position: { x: number; y: number }) => void;
  onHidePopover: () => void;
}

// Grid constants
const GRID_SIZE = 5;
const GRID_GAP = 4;
const MIN_TILE_SIZE = 44; // Minimum for accessibility
const MAX_TILE_SIZE = 56;

/**
 * 5x5 grid of emotions for a single quadrant.
 * Responsive sizing based on container width.
 */
export function EmotionGrid({
  quadrant,
  selectedIds,
  maxSelections,
  onSelect,
  onShowPopover,
  onHidePopover,
}: EmotionGridProps) {
  const theme = useTheme();
  const { width: windowWidth } = useWindowDimensions();
  const isDark = theme.dark;
  const zoneColors = colorZoneColors[quadrant.zone][isDark ? 'dark' : 'light'];

  // Calculate tile size based on available width
  // Account for padding (32) and grid gaps
  const availableWidth = Math.min(windowWidth - 32, 400);
  const calculatedTileSize = (availableWidth - GRID_GAP * (GRID_SIZE - 1)) / GRID_SIZE;
  const tileSize = Math.max(MIN_TILE_SIZE, Math.min(MAX_TILE_SIZE, calculatedTileSize));

  const gridWidth = tileSize * GRID_SIZE + GRID_GAP * (GRID_SIZE - 1);

  const isDisabled = selectedIds.length >= maxSelections;

  return (
    <Surface
      style={[
        styles.container,
        {
          backgroundColor: isDark ? theme.colors.surfaceVariant : theme.colors.surface,
          borderColor: zoneColors.border,
        },
      ]}
      elevation={1}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text
          variant="titleSmall"
          style={[styles.title, { color: zoneColors.text }]}
        >
          {quadrant.title}
        </Text>
        <Text
          variant="labelSmall"
          style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
        >
          {quadrant.subtitle}
        </Text>
      </View>

      {/* 5x5 Grid */}
      <View style={[styles.grid, { width: gridWidth }]}>
        {quadrant.emotions.map((row, rowIndex) => (
          <View key={rowIndex} style={[styles.row, { gap: GRID_GAP }]}>
            {row.map((emotion) => (
              <EmotionTile
                key={emotion.id}
                emotion={emotion}
                selected={selectedIds.includes(emotion.id)}
                disabled={isDisabled}
                onSelect={onSelect}
                onShowPopover={onShowPopover}
                onHidePopover={onHidePopover}
                tileSize={tileSize}
              />
            ))}
          </View>
        ))}
      </View>

      {/* Mobile hint */}
      {Platform.OS !== 'web' && (
        <Text
          variant="labelSmall"
          style={[styles.hint, { color: theme.colors.onSurfaceVariant }]}
        >
          Tap to learn more • Double-tap or hold to select
        </Text>
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 2,
  },
  grid: {
    gap: GRID_GAP,
  },
  row: {
    flexDirection: 'row',
  },
  hint: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.7,
  },
});

