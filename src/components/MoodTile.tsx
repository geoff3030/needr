import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, Pressable, Platform, View, ViewStyle } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import type { MoodData } from '../data/moodMeter';
import { colorZoneColors } from '../theme';

interface MoodTileProps {
  emotion: MoodData;
  selected: boolean;
  disabled: boolean;
  onSelect: (emotion: MoodData) => void;
  onShowPopover: (emotion: MoodData, position: { x: number; y: number }) => void;
  onHidePopover: () => void;
  tileSize: number;
  style?: ViewStyle; // For absolute positioning in quadrants
}

/**
 * Square emotion tile with keyboard and popover support
 */
export function MoodTile({
  emotion,
  selected,
  disabled,
  onSelect,
  onShowPopover,
  onHidePopover,
  tileSize,
  style,
}: MoodTileProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const tileRef = useRef<View>(null);
  const [isFocused, setIsFocused] = useState(false);
  const lastTapRef = useRef<number>(0);

  const zoneColors = colorZoneColors[emotion.colorZone][isDark ? 'dark' : 'light'];
  const intensityOpacity = Math.min(1.0, 0.4 + (emotion.intensity * 0.15));

  const getPosition = useCallback(
    (nativeEvent?: { pageX?: number; pageY?: number }) => ({
      x: nativeEvent?.pageX ?? 0,
      y: nativeEvent?.pageY ?? 0,
    }),
    []
  );

  const handleHoverIn = useCallback(
    (event: { nativeEvent: { pageX?: number; pageY?: number } }) => {
      if (Platform.OS === 'web') {
        onShowPopover(emotion, getPosition(event.nativeEvent));
      }
    },
    [emotion, onShowPopover, getPosition]
  );

  const handleHoverOut = useCallback(() => {
    if (Platform.OS === 'web') {
      onHidePopover();
    }
  }, [onHidePopover]);

  const handlePress = useCallback(() => {
    if (Platform.OS === 'web') {
      if (!disabled || selected) onSelect(emotion);
    } else {
      // Mobile: single tap shows popover, double-tap selects
      const now = Date.now();
      if (now - lastTapRef.current < 300) {
        if (!disabled || selected) {
          onSelect(emotion);
          onHidePopover();
        }
      } else {
        onShowPopover(emotion, { x: 0, y: 0 });
      }
      lastTapRef.current = now;
    }
  }, [emotion, selected, disabled, onSelect, onShowPopover, onHidePopover]);

  const handleFocus = useCallback(() => {
    if (Platform.OS !== 'web') return;
    setIsFocused(true);
    // Try to anchor near the tile for keyboard users.
    // RN-web supports measureInWindow on host elements.
    (tileRef.current as any)?.measureInWindow?.((x: number, y: number, w: number, h: number) => {
      onShowPopover(emotion, { x: x + w, y });
    });
  }, [emotion, onShowPopover]);

  const handleBlur = useCallback(() => {
    if (Platform.OS === 'web') {
      setIsFocused(false);
      onHidePopover();
    }
  }, [onHidePopover]);

  return (
    <Pressable
      ref={tileRef}
      onPress={handlePress}
      onHoverIn={handleHoverIn}
      onHoverOut={handleHoverOut}
      onFocus={handleFocus}
      onBlur={handleBlur}
      disabled={disabled && !selected}
      accessibilityRole="button"
      accessibilityLabel={emotion.label}
      accessibilityHint={emotion.definition}
      accessibilityState={{ selected, disabled: disabled && !selected }}
      style={({ pressed, hovered }) => {
        const showHover = (Platform.OS === 'web' && hovered) || isFocused;
        const backgroundColor = selected
          ? zoneColors.border
          : showHover
            ? (isDark ? `${zoneColors.border}4D` : `${zoneColors.border}40`)
            : (isDark
                ? `${zoneColors.background}${Math.round(intensityOpacity * 255)
                    .toString(16)
                    .padStart(2, '0')}`
                : zoneColors.background);

        const textColor = selected ? (isDark ? '#000000' : '#FFFFFF') : zoneColors.text;
        const borderColor =
          selected || showHover
            ? zoneColors.border
            : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)');

        return [
          styles.tile,
          {
            width: tileSize,
            height: tileSize,
            backgroundColor,
            borderColor,
            opacity: disabled && !selected ? 0.3 : pressed ? 0.85 : 1,
            borderWidth: 1.5,
          },
          style, // Apply external style for absolute positioning
        ];
      }}
    >
      <Text
        numberOfLines={1}
        style={[
          styles.label,
          {
            color: selected ? (isDark ? '#000000' : '#FFFFFF') : zoneColors.text,
            fontSize: Math.max(9, Math.min(12, tileSize / 6)),
            maxWidth: tileSize - 4,
          },
        ]}
      >
        {emotion.label}
      </Text>

      {selected && (
        <View
          style={[
            styles.checkmark,
            { borderColor: selected ? (isDark ? '#000000' : '#FFFFFF') : zoneColors.text },
          ]}
        >
          <Text
            style={{
              color: selected ? (isDark ? '#000000' : '#FFFFFF') : zoneColors.text,
              fontSize: 8,
              fontWeight: 'bold',
            }}
          >
            ✓
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
    ...Platform.select({
      web: {
        cursor: 'pointer',
        transitionProperty: 'background-color, border-color, opacity, transform',
        transitionDuration: '220ms',
        transitionTimingFunction: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
        outline: 'none',
        transform: 'scale(1)',
      },
    }),
  },
  label: {
    textAlign: 'center',
    fontWeight: '500',
    paddingHorizontal: 2,
  },
  checkmark: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
