import React from 'react';
import { View, StyleSheet, Modal, Pressable, Platform } from 'react-native';
import { Text, useTheme, Surface, Portal } from 'react-native-paper';
import type { EmotionData } from '../data/emotionsGrid';
import { colorZoneColors } from '../theme';

interface EmotionPopoverProps {
  emotion: EmotionData | null;
  visible: boolean;
  onDismiss: () => void;
  anchorPosition?: { x: number; y: number };
}

/**
 * Popover/Modal component that displays emotion details.
 * On web: positioned near the element (tooltip-like).
 * On mobile: centered modal for better touch UX.
 */
export function EmotionPopover({
  emotion,
  visible,
  onDismiss,
  anchorPosition,
}: EmotionPopoverProps) {
  const theme = useTheme();
  const isDark = theme.dark;

  if (!emotion || !visible) return null;

  const zoneColors = colorZoneColors[emotion.colorZone][isDark ? 'dark' : 'light'];

  // Web: Use positioned popover
  if (Platform.OS === 'web') {
    return (
      <Portal>
        <Pressable style={styles.webOverlay} onPress={onDismiss}>
          <View
            style={[
              styles.webPopover,
              {
                backgroundColor: theme.colors.surface,
                borderColor: zoneColors.border,
                // Position near anchor if available
                ...(anchorPosition && {
                  position: 'absolute',
                  top: Math.min(anchorPosition.y + 10, window.innerHeight - 200),
                  left: Math.max(10, Math.min(anchorPosition.x - 140, window.innerWidth - 300)),
                }),
              },
            ]}
            onStartShouldSetResponder={() => true}
          >
            <Text
              variant="titleMedium"
              style={[styles.label, { color: zoneColors.text }]}
            >
              {emotion.label}
            </Text>
            <Text
              variant="bodyMedium"
              style={[styles.definition, { color: theme.colors.onSurface }]}
            >
              {emotion.definition}
            </Text>
            <Text
              variant="bodySmall"
              style={[styles.example, { color: theme.colors.onSurfaceVariant }]}
            >
              "{emotion.example}"
            </Text>
          </View>
        </Pressable>
      </Portal>
    );
  }

  // Mobile: Use centered modal
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
      statusBarTranslucent
    >
      <Pressable style={styles.mobileOverlay} onPress={onDismiss}>
        <Surface
          style={[
            styles.mobileModal,
            {
              backgroundColor: theme.colors.surface,
              borderColor: zoneColors.border,
            },
          ]}
          elevation={4}
        >
          <Pressable onPress={(e) => e.stopPropagation()}>
            <Text
              variant="titleLarge"
              style={[styles.label, { color: zoneColors.text }]}
            >
              {emotion.label}
            </Text>
            <Text
              variant="bodyLarge"
              style={[styles.definition, { color: theme.colors.onSurface }]}
            >
              {emotion.definition}
            </Text>
            <Text
              variant="bodyMedium"
              style={[styles.example, { color: theme.colors.onSurfaceVariant }]}
            >
              "{emotion.example}"
            </Text>
            <Text
              variant="labelSmall"
              style={[styles.tapHint, { color: theme.colors.onSurfaceVariant }]}
            >
              Tap outside to close
            </Text>
          </Pressable>
        </Surface>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  webOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  webPopover: {
    maxWidth: 280,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    zIndex: 1001,
  },
  mobileOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 24,
  },
  mobileModal: {
    maxWidth: 340,
    width: '100%',
    padding: 24,
    borderRadius: 16,
    borderWidth: 3,
  },
  label: {
    fontWeight: '700',
    marginBottom: 8,
  },
  definition: {
    marginBottom: 12,
    lineHeight: 22,
  },
  example: {
    fontStyle: 'italic',
    lineHeight: 20,
  },
  tapHint: {
    marginTop: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
});

