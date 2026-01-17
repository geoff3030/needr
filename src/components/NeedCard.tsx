import React from 'react';
import { StyleSheet, Pressable, View, Platform } from 'react-native';
import { Text, useTheme, Surface } from 'react-native-paper';
import type { Need, NeedId } from '../data/needs';

interface NeedCardProps {
  need: Need;
  weight: number;
  rank: number; // 1 = Most Likely (red), 2 = Likely (orange), 3+ = Less Likely (yellow)
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

/**
 * Get color class for weight badge based on rank
 * 1st = red, 2nd = orange, 3rd+ = yellow
 */
function getWeightBadgeColor(rank: number, isDark: boolean) {
  if (rank === 1) {
    // Most Likely - red
    return isDark ? '#ef5350' : '#f44336';
  } else if (rank === 2) {
    // Likely - orange
    return isDark ? '#ff9800' : '#ff9800';
  } else {
    // Less Likely - yellow
    return isDark ? '#ffc107' : '#ffb300';
  }
}

/**
 * Get text label based on rank
 */
function getWeightLabel(rank: number): string {
  if (rank === 1) return 'Most Likely';
  if (rank === 2) return 'Likely';
  return 'Less Likely';
}

export function NeedCard({
  need,
  weight,
  rank,
  selected,
  onPress,
  disabled = false,
}: NeedCardProps) {
  const theme = useTheme();
  const badgeColor = getWeightBadgeColor(rank, theme.dark);
  const weightLabel = getWeightLabel(rank);
  const weightPercent = Math.round(weight * 100); // Still used for bar width

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled && !selected}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: disabled && !selected }}
      accessibilityLabel={`${need.name}: ${need.definition}`}
      style={({ pressed }) => [
        styles.pressable,
        {
          opacity: disabled && !selected ? 0.5 : pressed ? 0.85 : 1,
        },
      ]}
    >
      <Surface
        style={[
          styles.card,
          {
            backgroundColor: selected
              ? theme.colors.primaryContainer
              : theme.colors.surface,
            borderColor: selected
              ? theme.colors.primary
              : theme.colors.outline,
            borderWidth: selected ? 2 : 1,
            ...(Platform.OS === 'web'
              ? ({
                  cursor: disabled && !selected ? 'not-allowed' : 'pointer',
                  transitionProperty: 'background-color, border-color',
                  transitionDuration: '150ms',
                  transitionTimingFunction: 'ease-out',
                } as any)
              : {}),
          },
        ]}
        elevation={selected ? 2 : 0}
      >
        {/* Header with title and weight badge */}
        <View style={styles.header}>
          <Text
            variant="titleMedium"
            style={[
              styles.title,
              {
                color: selected
                  ? theme.colors.onPrimaryContainer
                  : theme.colors.onSurface,
                flex: 1,
              },
            ]}
            numberOfLines={2}
          >
            {need.name}
          </Text>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: badgeColor,
              },
            ]}
          >
            <Text
              variant="labelSmall"
              style={[styles.badgeText, { color: '#ffffff' }]}
            >
              {weightLabel}
            </Text>
          </View>
        </View>

        {/* Weight indicator bar */}
        <View
          style={[
            styles.weightBar,
            {
              backgroundColor: theme.colors.surfaceVariant,
            },
          ]}
        >
          <View
            style={[
              styles.weightBarFill,
              {
                width: `${weightPercent}%`,
                backgroundColor: badgeColor,
              },
            ]}
          />
        </View>

        {/* Definition */}
        <Text
          variant="bodyMedium"
          style={[
            styles.definition,
            {
              color: selected
                ? theme.colors.onPrimaryContainer
                : theme.colors.onSurface,
            },
          ]}
        >
          {need.definition}
        </Text>

        {/* Met signs */}
        <View style={styles.signsContainer}>
          <Text
            variant="labelMedium"
            style={[
              styles.signsLabel,
              {
                color: selected
                  ? theme.colors.onPrimaryContainer
                  : theme.colors.primary,
              },
            ]}
          >
            Met signs:
          </Text>
          {need.metSigns.map((sign, index) => (
            <View key={index} style={styles.signRow}>
              <Text
                variant="bodySmall"
                style={[
                  styles.signBullet,
                  {
                    color: selected
                      ? theme.colors.onPrimaryContainer
                      : theme.colors.onSurfaceVariant,
                  },
                ]}
              >
                •
              </Text>
              <Text
                variant="bodySmall"
                style={[
                  styles.signText,
                  {
                    color: selected
                      ? theme.colors.onPrimaryContainer
                      : theme.colors.onSurface,
                  },
                ]}
              >
                {sign}
              </Text>
            </View>
          ))}
        </View>

        {/* Unmet signs */}
        <View style={styles.signsContainer}>
          <Text
            variant="labelMedium"
            style={[
              styles.signsLabel,
              {
                color: selected
                  ? theme.colors.onPrimaryContainer
                  : theme.colors.error,
              },
            ]}
          >
            Unmet signs:
          </Text>
          {need.unmetSigns.map((sign, index) => (
            <View key={index} style={styles.signRow}>
              <Text
                variant="bodySmall"
                style={[
                  styles.signBullet,
                  {
                    color: selected
                      ? theme.colors.onPrimaryContainer
                      : theme.colors.onSurfaceVariant,
                  },
                ]}
              >
                •
              </Text>
              <Text
                variant="bodySmall"
                style={[
                  styles.signText,
                  {
                    color: selected
                      ? theme.colors.onPrimaryContainer
                      : theme.colors.onSurface,
                  },
                ]}
              >
                {sign}
              </Text>
            </View>
          ))}
        </View>
      </Surface>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    minWidth: 280,
    maxWidth: 340,
    flex: 1,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  title: {
    fontWeight: '600',
    flexShrink: 1,
  },
  badge: {
    minWidth: 88,
    paddingHorizontal: 10,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontWeight: '700',
    fontSize: 11,
  },
  weightBar: {
    height: 4,
    borderRadius: 2,
    marginBottom: 12,
    overflow: 'hidden',
  },
  weightBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  definition: {
    marginBottom: 16,
    lineHeight: 20,
  },
  signsContainer: {
    marginBottom: 12,
  },
  signsLabel: {
    fontWeight: '600',
    marginBottom: 6,
  },
  signRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 4,
    paddingLeft: 4,
  },
  signBullet: {
    marginRight: 8,
    marginTop: 2,
  },
  signText: {
    flex: 1,
    lineHeight: 18,
  },
});

