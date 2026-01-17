import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import type { Quadrant, MoodData } from '../data/moodMeter';
import { getMoodDataByQuadrant } from '../data/moodMeter';
import { MoodTile } from './MoodTile';

const GRID_PX = 720;
const GRID_SIZE = 7;
const TILE_SIZE = GRID_PX / GRID_SIZE; // ~102.857

function sortByGrid(a: MoodData, b: MoodData) {
  if (a.quadrantRow !== b.quadrantRow) return a.quadrantRow - b.quadrantRow;
  return a.quadrantCol - b.quadrantCol;
}

function quadrantToBorder(q: Quadrant) {
  switch (q) {
    case 'high_unpleasant':
      return 'border-[#ef5350]';
    case 'high_pleasant':
      return 'border-[#fdd835]';
    case 'low_unpleasant':
      return 'border-[#42a5f5]';
    case 'low_pleasant':
      return 'border-[#66bb6a]';
  }
}

function quadrantToBorderColor(q: Quadrant) {
  switch (q) {
    case 'high_unpleasant':
      return '#ef5350';
    case 'high_pleasant':
      return '#fdd835';
    case 'low_unpleasant':
      return '#42a5f5';
    case 'low_pleasant':
      return '#66bb6a';
  }
}

export function QuadrantEmotionGrid({
  quadrant,
  selectedIds,
  maxSelections,
  onSelectEmotion,
  onShowPopover,
  onHidePopover,
}: {
  quadrant: Quadrant;
  selectedIds: string[];
  maxSelections: number;
  onSelectEmotion: (emotion: MoodData) => void;
  onShowPopover: (emotion: MoodData, position: { x: number; y: number }) => void;
  onHidePopover: () => void;
}) {
  const data = useMemo(() => getMoodDataByQuadrant()[quadrant].slice().sort(sortByGrid), [quadrant]);

  const isDisabled = selectedIds.length >= maxSelections;
  const border = quadrantToBorder(quadrant);
  const borderColor = quadrantToBorderColor(quadrant);

  return (
    <View className="w-[720px] h-[720px] relative" style={styles.root}>
      {/* 7×7 grid (uses existing MoodTile for hover/focus/selection behavior) */}
      <View
        className={['w-[720px] h-[720px] border-2 overflow-hidden', border].join(' ')}
        style={[styles.gridShell, { borderColor }]}
      >
        <View style={styles.gridInner}>
          {data.map((emotion) => (
            <MoodTile
              key={emotion.id}
              emotion={emotion}
              selected={selectedIds.includes(emotion.id)}
              disabled={isDisabled && !selectedIds.includes(emotion.id)}
              onSelect={onSelectEmotion}
              onShowPopover={onShowPopover}
              onHidePopover={onHidePopover}
              tileSize={TILE_SIZE}
              style={{
                position: 'absolute',
                left: emotion.quadrantCol * TILE_SIZE,
                top: emotion.quadrantRow * TILE_SIZE,
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: 720, height: 720 },
  gridShell: {
    width: 720,
    height: 720,
    borderWidth: 2,
    overflow: 'hidden',
  },
  gridInner: {
    position: 'relative',
    width: GRID_PX,
    height: GRID_PX,
  },
});


