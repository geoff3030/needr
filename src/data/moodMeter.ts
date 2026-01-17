import { EMOTIONS, type EmotionItem, type Quadrant } from './emotions-and-definitions';
import type { ColorZone } from '../types';

// Re-export Quadrant for components
export type { Quadrant };

export interface MoodData {
  id: string; // Use label-based ID
  label: string;
  quadrant: Quadrant;
  definition: string;
  example: string;
  quadrantRow: number; // 0-6 within quadrant (7x7 grid)
  quadrantCol: number; // 0-6 within quadrant (7x7 grid)
  intensity: number; // 0 = mildest (center), higher = more intense
  colorZone: ColorZone;
}

const quadrantToColorZone: Record<Quadrant, ColorZone> = {
  'high_unpleasant': 'red',
  'high_pleasant': 'yellow',
  'low_unpleasant': 'blue',
  'low_pleasant': 'green',
};

/**
 * Calculate Manhattan distance from center (3,3) for a 7x7 grid
 */
function getManhattanDistance(row: number, col: number): number {
  return Math.abs(row - 3) + Math.abs(col - 3);
}

/**
 * Place emotions in 7x7 grid with mildest in center (position [3,3])
 * Intensity increases outward by Manhattan distance rings
 * Within the same distance ring, use stable ordering (top-to-bottom, left-to-right)
 */
function placeEmotionsIn7x7(emotions: EmotionItem[]): MoodData[] {
  if (emotions.length === 0) return [];
  
  // Take first 49 emotions (should be exactly 49)
  const sorted = [...emotions].slice(0, 49);
  
  // Generate all positions in Manhattan distance order (center outward)
  const positions: Array<{ row: number; col: number; distance: number }> = [];
  for (let row = 0; row < 7; row++) {
    for (let col = 0; col < 7; col++) {
      const distance = getManhattanDistance(row, col);
      positions.push({ row, col, distance });
    }
  }
  
  // Sort positions by distance (center first), then by row, then by col
  positions.sort((a, b) => {
    if (a.distance !== b.distance) return a.distance - b.distance;
    if (a.row !== b.row) return a.row - b.row;
    return a.col - b.col;
  });
  
  // Place emotions in order
  const result: MoodData[] = [];
  sorted.forEach((emotion, index) => {
    const pos = positions[index];
    if (pos) {
      // Create ID from label (normalize for matching)
      const id = emotion.label.toLowerCase().replace(/\s+/g, '-');
      
      const moodData: MoodData = {
        id,
        label: emotion.label,
        quadrant: emotion.quadrant,
        definition: emotion.definition,
        example: emotion.example,
        quadrantRow: pos.row,
        quadrantCol: pos.col,
        intensity: pos.distance,
        colorZone: quadrantToColorZone[emotion.quadrant],
      };
      result.push(moodData);
    }
  });
  
  return result;
}

/**
 * Group emotions by quadrant and place each in a 7x7 grid
 */
export const moodMeterData: MoodData[] = (() => {
  const byQuadrant: Record<Quadrant, EmotionItem[]> = {
    'high_unpleasant': [],
    'high_pleasant': [],
    'low_unpleasant': [],
    'low_pleasant': [],
  };
  
  // Group emotions by quadrant
  EMOTIONS.forEach((emotion) => {
    byQuadrant[emotion.quadrant].push(emotion);
  });
  
  // Place each quadrant in a 7x7 grid
  const allMoodData: MoodData[] = [];
  Object.entries(byQuadrant).forEach(([quadrant, emotions]) => {
    if (emotions.length > 49) {
      console.warn(`Quadrant ${quadrant} has ${emotions.length} emotions, slicing to 49`);
      emotions = emotions.slice(0, 49);
    } else if (emotions.length < 49) {
      console.warn(`Quadrant ${quadrant} has only ${emotions.length} emotions, expected 49`);
    }
    const placed = placeEmotionsIn7x7(emotions);
    allMoodData.push(...placed);
  });
  
  return allMoodData;
})();

/**
 * Get mood data by ID (label-based)
 */
export const getMoodDataById = (id: string): MoodData | undefined => {
  // Try exact match first
  let found = moodMeterData.find((emotion) => emotion.id === id);
  if (found) return found;
  
  // Try case-insensitive label match
  const normalizedId = id.toLowerCase().replace(/\s+/g, '-');
  found = moodMeterData.find((emotion) => emotion.id === normalizedId);
  if (found) return found;
  
  // Try label match
  found = moodMeterData.find((emotion) => emotion.label.toLowerCase() === id.toLowerCase());
  return found;
};

/**
 * Get emotions grouped by quadrant for rendering
 */
export const getMoodDataByQuadrant = (): Record<Quadrant, MoodData[]> => {
  const result: Record<Quadrant, MoodData[]> = {
    'high_unpleasant': [],
    'high_pleasant': [],
    'low_unpleasant': [],
    'low_pleasant': [],
  };
  
  moodMeterData.forEach((emotion) => {
    result[emotion.quadrant].push(emotion);
  });
  
  // Sort each quadrant by row then col for consistent rendering
  Object.values(result).forEach((quadrant) => {
    quadrant.sort((a, b) => {
      if (a.quadrantRow !== b.quadrantRow) return a.quadrantRow - b.quadrantRow;
      return a.quadrantCol - b.quadrantCol;
    });
  });
  
  return result;
};
