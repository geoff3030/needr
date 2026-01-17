import React, { useState, useCallback, useRef } from 'react';
import { StyleSheet, Pressable, Platform, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import type { EmotionData } from '../data/emotionsGrid';
import { colorZoneColors } from '../theme';

interface EmotionTileProps {
  emotion: EmotionData;
  selected: boolean;
  disabled: boolean;
  onSelect: (emotion: EmotionData) => void;
  onShowPopover: (emotion: EmotionData, position: { x: number; y: number }) => void;
  onHidePopover: () => void;
  tileSize: number;
}

/**
 * Individual emotion tile in the 5x5 grid.
 * - Web: Hover shows popover, click toggles selection
 * - Mobile: Tap shows popover, double-tap or long-press selects
 */
export function EmotionTile({
  emotion,
  selected,
  disabled,
  onSelect,
  onShowPopover,
  onHidePopover,
  tileSize,
}: EmotionTileProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const tileRef = useRef<View>(null);
  const [isHovered, setIsHovered] = useState(false);
  const lastTapRef = useRef<number>(0);

  const zoneColors = colorZoneColors[emotion.colorZone][isDark ? 'dark' : 'light'];

  // Calculate opacity based on intensity (center is softer, edges are stronger)
  const intensityOpacity = 0.4 + (emotion.intensity * 0.15);

  const getBackgroundColor = () => {
    if (selected) {
      return zoneColors.border;
    }
    if (isHovered && Platform.OS === 'web') {
      return isDark 
        ? `${zoneColors.border}40` 
        : `${zoneColors.border}30`;
    }
    return isDark
      ? `${zoneColors.background}${Math.round(intensityOpacity * 255).toString(16).padStart(2, '0')}`
      : zoneColors.background;
  };

  const getTextColor = () => {
    if (selected) {
      return isDark ? '#000000' : '#FFFFFF';
    }
    return zoneColors.text;
  };

  const getBorderColor = () => {
    if (selected || isHovered) {
      return zoneColors.border;
    }
    return 'transparent';
  };

  // Get position for popover
  const getPosition = useCallback((nativeEvent: { pageX?: number; pageY?: number }) => {
    return {
      x: nativeEvent.pageX ?? 0,
      y: nativeEvent.pageY ?? 0,
    };
  }, []);

  // Handle hover events (web only)
  const handleHoverIn = useCallback((event: { nativeEvent: { pageX?: number; pageY?: number } }) => {
    if (Platform.OS === 'web') {
      setIsHovered(true);
      onShowPopover(emotion, getPosition(event.nativeEvent));
    }
  }, [emotion, onShowPopover, getPosition]);

  const handleHoverOut = useCallback(() => {
    if (Platform.OS === 'web') {
      setIsHovered(false);
      onHidePopover();
    }
  }, [onHidePopover]);

  // Handle press/tap
  const handlePress = useCallback((event: { nativeEvent: { pageX?: number; pageY?: number } }) => {
    if (Platform.OS === 'web') {
      // Web: Single click toggles selection
      if (!disabled || selected) {
        onSelect(emotion);
      }
    } else {
      // Mobile: Single tap shows popover, double-tap selects
      const now = Date.now();
      const DOUBLE_TAP_DELAY = 300;

      if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
        // Double tap - select
        if (!disabled || selected) {
          onSelect(emotion);
          onHidePopover();
        }
      } else {
        // Single tap - show popover
        onShowPopover(emotion, getPosition(event.nativeEvent));
      }
      lastTapRef.current = now;
    }
  }, [emotion, selected, disabled, onSelect, onShowPopover, onHidePopover, getPosition]);

  // Handle long press (mobile selection alternative)
  const handleLongPress = useCallback(() => {
    if (Platform.OS !== 'web') {
      if (!disabled || selected) {
        onSelect(emotion);
        onHidePopover();
      }
    }
  }, [emotion, selected, disabled, onSelect, onHidePopover]);

  // Truncate label for small tiles
  const displayLabel = emotion.label.length > 10 
    ? emotion.label.substring(0, 8) + '…'
    : emotion.label;

  return (
    <Pressable
      ref={tileRef}
      onPress={handlePress}
      onLongPress={handleLongPress}
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      delayLongPress={500}
      disabled={disabled && !selected}
      accessibilityRole="button"
      accessibilityLabel={emotion.label}
      accessibilityHint={
        Platform.OS === 'web'
          ? `${emotion.definition}. Click to ${selected ? 'deselect' : 'select'}.`
          : `${emotion.definition}. Double-tap or long-press to ${selected ? 'deselect' : 'select'}.`
      }
      accessibilityState={{ selected, disabled: disabled && !selected }}
      style={({ pressed }) => [
        styles.tile,
        {
          width: tileSize,
          height: tileSize,
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          opacity: disabled && !selected ? 0.4 : pressed ? 0.8 : 1,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
      ]}
    >
      <Text
        variant="labelSmall"
        numberOfLines={2}
        style={[
          styles.label,
          {
            color: getTextColor(),
            fontSize: tileSize < 50 ? 9 : tileSize < 60 ? 10 : 11,
          },
        ]}
      >
        {displayLabel}
      </Text>
      {selected && (
        <View style={[styles.checkmark, { borderColor: getTextColor() }]}>
          <Text style={{ color: getTextColor(), fontSize: 8 }}>✓</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: 6,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
    // Web-specific cursor
    ...Platform.select({
      web: {
        cursor: 'pointer',
        transition: 'all 0.15s ease-out',
      },
    }),
  },
  label: {
    textAlign: 'center',
    fontWeight: '500',
  },
  checkmark: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

