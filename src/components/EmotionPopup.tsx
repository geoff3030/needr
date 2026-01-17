import React, { useEffect, useState, useMemo } from 'react';
import { View, StyleSheet, Modal, Pressable, Platform } from 'react-native';
import { Text, useTheme, Surface, Button, Portal } from 'react-native-paper';
import type { MoodData } from '../data/moodMeter';
import { colorZoneColors } from '../theme';
import { getMoodDataByQuadrant } from '../data/moodMeter';

type Anchor = { x: number; y: number };

interface EmotionPopupProps {
  emotion: MoodData | null;
  visible: boolean;
  anchor?: Anchor;
  onDismiss: () => void;
  onHoverChange?: (hovering: boolean) => void;
}

/**
 * Transparent-blurry (glassmorphism) emotion popup.
 * On web: fixed-position popover with backdrop blur.
 * On mobile: centered modal with semi-transparent background.
 *
 * Key points:
 * - Semi-transparent background with backdrop blur for glass effect
 * - useEffect prevents re-renders that cause flicker
 * - Smooth float-in animation
 */
export function EmotionPopup({
  emotion,
  visible,
  anchor,
  onDismiss,
  onHoverChange,
}: EmotionPopupProps) {
  const theme = useTheme();
  const isDark = theme.dark;
  const [isStable, setIsStable] = useState(false);

  // Calculate which tiles are underneath/blocked by the popup
  // Only include tiles whose center label is actually obscured by the popup
  const blockedTiles = useMemo(() => {
    if (!emotion || !anchor) return [];
    
    const quadrantData = getMoodDataByQuadrant();
    const quadrantEmotions = quadrantData[emotion.quadrant] || [];
    
    // Popup dimensions and position on screen
    const POPUP_WIDTH = 300; // Average width (between 260-340)
    const POPUP_HEIGHT = 220; // Approximate height based on content
    const POPUP_OFFSET_X = 12; // Offset from anchor
    const POPUP_OFFSET_Y = 12; // Offset from anchor
    
    const popupLeft = anchor.x + POPUP_OFFSET_X;
    const popupTop = anchor.y + POPUP_OFFSET_Y;
    const popupRight = popupLeft + POPUP_WIDTH;
    const popupBottom = popupTop + POPUP_HEIGHT;
    
    // Tile dimensions
    const TILE_SIZE = 100;
    const SPACING = 2;
    const TILE_CENTER_OFFSET = TILE_SIZE / 2; // 50px from tile edge to center

    // The anchor is the mouse position on the hovered tile
    // The popup appears at anchor + (12, 12), positioned below and to the right
    // Since the popup appears offset from the anchor, the anchor is typically
    // near the top-left or left edge of the tile (so popup doesn't cover the tile itself)
    // Estimate hovered tile center: anchor is likely near top-left, center is ~50px down/right
    // But also consider that anchor might be at different positions, so we'll use a range
    // Most conservatively: assume anchor at top-left, center at +50px
    const hoveredTileCenterX = anchor.x + TILE_CENTER_OFFSET;
    const hoveredTileCenterY = anchor.y + TILE_CENTER_OFFSET;
    
    // Additional check: tiles above the popup should never be blocked
    // The popup starts at anchor.y + 12, so any tile center above that (tileCenterY < popupTop) 
    // cannot be obscured. We'll enforce this strictly.

    // Filter to tiles whose centers fall within popup bounds
    const obscuredEmotions = quadrantEmotions.filter((e) => {
      if (e.id === emotion.id) return false; // Don't show the current emotion

      // Calculate relative grid position to hovered tile
      const colDiff = e.quadrantCol - emotion.quadrantCol;
      const rowDiff = e.quadrantRow - emotion.quadrantRow;

      // Critical: Tiles above the hovered tile (rowDiff < 0) should rarely be blocked
      // The popup appears below and to the right of the anchor (mouse position)
      // If a tile is above the hovered tile, its center will be well above the popup
      // unless the hovered tile center is estimated very incorrectly.
      // For safety, exclude tiles that are clearly above (rowDiff < 0)
      if (rowDiff < 0) {
        return false;
      }

      // Skip tiles that are too far away (popup won't reach them)
      if (Math.abs(colDiff) > 4 || rowDiff > 4) return false;

      // This tile's center screen position
      const tileCenterX = hoveredTileCenterX + (colDiff * (TILE_SIZE + SPACING));
      const tileCenterY = hoveredTileCenterY + (rowDiff * (TILE_SIZE + SPACING));

      // Additional safety check: Tiles above the popup cannot be obscured
      // The popup starts at popupTop (anchor.y + 12), so any tile center above that
      // is definitively not blocked.
      if (tileCenterY < popupTop) {
        return false;
      }

      // Check if tile center is within popup horizontal and vertical bounds
      const isWithinBounds = (
        tileCenterX >= popupLeft &&
        tileCenterX <= popupRight &&
        tileCenterY >= popupTop &&
        tileCenterY <= popupBottom
      );

      return isWithinBounds;
    });
    
    // Sort by proximity (closer first) and limit to most relevant
    return obscuredEmotions
      .sort((a, b) => {
        const aDist = Math.abs(a.quadrantRow - emotion.quadrantRow) + 
                     Math.abs(a.quadrantCol - emotion.quadrantCol);
        const bDist = Math.abs(b.quadrantRow - emotion.quadrantRow) + 
                     Math.abs(b.quadrantCol - emotion.quadrantCol);
        return aDist - bDist;
      })
      .slice(0, 8)
      .map(e => e.label);
  }, [emotion, anchor]);

  // Small stabilization delay reduces hover thrash during fast pointer sweeps
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => setIsStable(true), 50);
      return () => clearTimeout(timer);
    } else {
      setIsStable(false);
    }
  }, [visible]);

  if (!emotion || !visible || !isStable) return null;

  const zone = emotion.colorZone as 'red' | 'blue' | 'yellow' | 'green';
  const zoneColors = colorZoneColors[zone][isDark ? 'dark' : 'light'];

  // Web: fixed-position solid popover (no overlay → avoids grid flashing)
  if (Platform.OS === 'web') {
    const left = Math.max(12, (anchor?.x ?? 0) + 12);
    const top = Math.max(12, (anchor?.y ?? 0) + 12);

    return (
      <Portal>
        <Pressable
          style={[styles.webPopoverHost, { left, top }]}
          onHoverIn={() => onHoverChange?.(true)}
          onHoverOut={() => onHoverChange?.(false)}
          pointerEvents="auto"
        >
          <Surface
            style={[
              styles.webPopover,
              {
                backgroundColor: isDark 
                  ? 'rgba(30, 30, 30, 0.60)' 
                  : 'rgba(255, 255, 255, 0.60)',
                borderColor: zoneColors.border,
              },
            ]}
            elevation={6 as any}
          >
            <Text variant="titleLarge" style={[styles.label, { color: zoneColors.text }]}>
              {emotion.label}
            </Text>
            <Text variant="bodyMedium" style={[styles.definition, { color: theme.colors.onSurface }]}>
              {emotion.definition}
            </Text>
            <Text variant="bodySmall" style={[styles.example, { color: theme.colors.onSurfaceVariant }]}>
              <Text style={{ fontStyle: 'italic' }}>"{emotion.example}"</Text>
            </Text>
            
            {/* Blocked tiles section */}
            {blockedTiles.length > 0 && (
              <View style={styles.blockedTilesContainer}>
                <Text 
                  variant="labelSmall" 
                  style={[styles.blockedTilesLabel, { color: theme.colors.onSurfaceVariant }]}
                >
                  Blocked tiles:
                </Text>
                <Text 
                  variant="bodySmall" 
                  style={[styles.blockedTilesList, { color: theme.colors.onSurfaceVariant }]}
                  numberOfLines={3}
                >
                  {blockedTiles.join(', ')}
                </Text>
              </View>
            )}
            
            <Text variant="labelSmall" style={[styles.tapHint, { color: theme.colors.onSurfaceVariant }]}>
              Roll off the card to close
            </Text>
          </Surface>
        </Pressable>
      </Portal>
    );
  }

  // Mobile: Centered modal with close button and solid background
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
              backgroundColor: isDark 
                ? 'rgba(30, 30, 30, 0.65)' 
                : 'rgba(255, 255, 255, 0.65)',
              borderColor: zoneColors.border,
            },
          ]}
          elevation={6 as any}
        >
          <Pressable onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text
                variant="titleLarge"
                style={[styles.label, { color: zoneColors.text, flex: 1 }]}
              >
                {emotion.label}
              </Text>
              <Button mode="text" onPress={onDismiss} compact>
                Close
              </Button>
            </View>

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
              <Text style={{ fontStyle: 'italic' }}>
                "{emotion.example}"
              </Text>
            </Text>

            {/* Blocked tiles section for mobile */}
            {blockedTiles.length > 0 && (
              <View style={styles.blockedTilesContainer}>
                <Text 
                  variant="labelSmall" 
                  style={[styles.blockedTilesLabel, { color: theme.colors.onSurfaceVariant }]}
                >
                  Blocked tiles:
                </Text>
                <Text 
                  variant="bodySmall" 
                  style={[styles.blockedTilesList, { color: theme.colors.onSurfaceVariant }]}
                >
                  {blockedTiles.join(', ')}
                </Text>
              </View>
            )}

            <Text
              variant="labelSmall"
              style={[styles.tapHint, { color: theme.colors.onSurfaceVariant }]}
            >
              Tap outside or press Close to dismiss
            </Text>
          </Pressable>
        </Surface>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  webPopoverHost: {
    position: 'fixed',
    zIndex: 1000,
    pointerEvents: 'auto',
    ...Platform.select({
      web: {
        animation: 'floatIn 280ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
      } as any,
    }),
  },
  webPopover: {
    maxWidth: 340,
    minWidth: 260,
    padding: 18,
    borderRadius: 14,
    borderWidth: 2,
    opacity: 1,
    ...Platform.select({
      web: {
        transitionProperty: 'opacity, transform',
        transitionDuration: '280ms',
        transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        transform: 'translateY(0px) scale(1)',
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      } as any,
    }),
  },
  mobileOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
      } as any,
    }),
  },
  mobileModal: {
    maxWidth: 340,
    width: '100%',
    padding: 24,
    borderRadius: 16,
    borderWidth: 2.5,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      } as any,
    }),
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  label: {
    fontWeight: '700',
    marginBottom: 8,
  },
  definition: {
    marginVertical: 12,
    lineHeight: 22,
  },
  example: {
    fontStyle: 'italic',
    marginVertical: 12,
    lineHeight: 20,
  },
  tapHint: {
    marginTop: 16,
    textAlign: 'center',
    opacity: 0.7,
  },
  blockedTilesContainer: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  blockedTilesLabel: {
    fontWeight: '600',
    marginBottom: 6,
    opacity: 0.8,
  },
  blockedTilesList: {
    opacity: 0.7,
    lineHeight: 18,
  },
});

