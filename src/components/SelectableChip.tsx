import React from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import type { ColorZone } from '../types';
import { colorZoneColors } from '../theme';

interface SelectableChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  colorZone?: ColorZone;
  accessibilityHint?: string;
}

export function SelectableChip({
  label,
  selected,
  onPress,
  disabled = false,
  colorZone,
  accessibilityHint,
}: SelectableChipProps) {
  const theme = useTheme();
  const isDark = theme.dark;

  // Get colors based on color zone or default
  const getColors = () => {
    if (colorZone) {
      const zoneColors = colorZoneColors[colorZone][isDark ? 'dark' : 'light'];
      if (selected) {
        return {
          background: zoneColors.border,
          text: isDark ? '#000000' : '#FFFFFF',
          border: zoneColors.border,
        };
      }
      return {
        background: zoneColors.background,
        text: zoneColors.text,
        border: zoneColors.border,
      };
    }

    // Default colors without color zone
    if (selected) {
      return {
        background: theme.colors.primary,
        text: theme.colors.onPrimary,
        border: theme.colors.primary,
      };
    }
    return {
      background: theme.colors.surfaceVariant,
      text: theme.colors.onSurfaceVariant,
      border: theme.colors.outline,
    };
  };

  const colors = getColors();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: colors.background,
          borderColor: colors.border,
          opacity: disabled && !selected ? 0.5 : pressed ? 0.8 : 1,
        },
      ]}
    >
      <View style={styles.content}>
        <Text
          variant="labelLarge"
          style={[styles.label, { color: colors.text }]}
          numberOfLines={2}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 56,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    textAlign: 'center',
  },
});

