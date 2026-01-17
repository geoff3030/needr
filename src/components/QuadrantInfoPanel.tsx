import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { Chip, Text } from 'react-native-paper';
import { EMOTIONS } from '../data/emotions-and-definitions';
import type { Quadrant } from '../data/moodMeter';
import type { MoodData } from '../data/moodMeter';

type QuadrantInfo = {
  quadrant: Quadrant;
  title: string;
  description: string;
  borderColor: string;
};

const INFO: QuadrantInfo[] = [
  {
    quadrant: 'high_unpleasant',
    title: 'High Energy Unpleasant',
    description: 'You are experiencing negative emotions with a lot of energy.',
    borderColor: '#ef5350',
  },
  {
    quadrant: 'high_pleasant',
    title: 'High Energy Pleasant',
    description: 'You are experiencing positive emotions with a lot of energy.',
    borderColor: '#fdd835',
  },
  {
    quadrant: 'low_unpleasant',
    title: 'Low Energy Unpleasant',
    description: 'You are experiencing negative emotions with low energy.',
    borderColor: '#42a5f5',
  },
  {
    quadrant: 'low_pleasant',
    title: 'Low Energy Pleasant',
    description: 'You are experiencing positive emotions with low energy (calm/settled).',
    borderColor: '#66bb6a',
  },
];

function getExamples(quadrant: Quadrant, count = 6): string[] {
  // Use the canonical EMOTIONS order (already roughly mild -> intense per quadrant)
  return EMOTIONS.filter((e) => e.quadrant === quadrant)
    .slice(0, count)
    .map((e) => e.label);
}

function generateIStatements(emotion: MoodData): string[] {
  const { label, definition, example } = emotion;
  const lowerLabel = label.toLowerCase();

  // Statement 1: Simple, direct feeling statement
  const statement1 = `I feel ${lowerLabel} right now.`;

  // Statement 2: Create a natural "I notice/experience" statement from definition
  let statement2 = '';
  const def = definition.trim();
  const defLower = def.toLowerCase();
  
  // Handle "X that makes you Y" pattern -> "I notice I'm Y"
  if (defLower.includes('that makes you')) {
    const afterMakes = def.split(/that makes you\s+/i)[1];
    if (afterMakes) {
      // Remove trailing period and lowercase first letter
      const cleaned = afterMakes.replace(/\.$/, '').trim();
      const firstChar = cleaned.charAt(0).toLowerCase();
      statement2 = `I notice I'm ${firstChar}${cleaned.slice(1)}`;
    } else {
      statement2 = `I'm experiencing ${defLower}`;
    }
  }
  // Handle "X that Y" pattern -> "I notice Y"
  else if (defLower.includes(' that ')) {
    const afterThat = def.split(/ that /i)[1];
    if (afterThat) {
      const cleaned = afterThat.replace(/\.$/, '').trim();
      const firstChar = cleaned.charAt(0).toLowerCase();
      statement2 = `I notice ${firstChar}${cleaned.slice(1)}`;
    } else {
      statement2 = `I'm experiencing ${defLower}`;
    }
  }
  // Handle definitions starting with "A/An"
  else if (defLower.match(/^(a|an)\s+/)) {
    statement2 = `I'm experiencing ${defLower}`;
  }
  // Handle other patterns - try to make it natural
  else {
    // For simple definitions, add "I notice" or "I'm experiencing"
    if (defLower.includes('mood') || defLower.includes('feeling')) {
      statement2 = `I'm experiencing ${defLower}`;
    } else {
      const firstChar = def.charAt(0).toLowerCase();
      statement2 = `I notice ${firstChar}${def.slice(1)}`;
    }
  }

  // Statement 3: Convert example to natural first-person with proper grammar
  let statement3 = '';
  let firstPerson = example.trim();
  
  // Handle "You're X when Y" -> "I'm X when Y"
  firstPerson = firstPerson.replace(/^You're\s+/i, "I'm ");
  firstPerson = firstPerson.replace(/^You are\s+/i, "I am ");
  firstPerson = firstPerson.replace(/^You feel\s+/i, "I feel ");
  firstPerson = firstPerson.replace(/^You\s+/i, "I ");
  
  // Fix possessive
  firstPerson = firstPerson.replace(/\byour\b/gi, "my");
  
  // Fix "you" as subject in middle of sentence
  firstPerson = firstPerson.replace(/\byou want\b/gi, "I want");
  firstPerson = firstPerson.replace(/\byou can\b/gi, "I can");
  firstPerson = firstPerson.replace(/\byou keep\b/gi, "I keep");
  firstPerson = firstPerson.replace(/\byou don't\b/gi, "I don't");
  firstPerson = firstPerson.replace(/\byou can't\b/gi, "I can't");
  firstPerson = firstPerson.replace(/\byou feel\b/gi, "I feel");
  firstPerson = firstPerson.replace(/\byou're\b/gi, "I'm");
  firstPerson = firstPerson.replace(/\byou are\b/gi, "I am");
  
  // Fix "me" incorrectly used as subject (should be "I")
  firstPerson = firstPerson.replace(/\bme want\b/gi, "I want");
  firstPerson = firstPerson.replace(/\bme feel\b/gi, "I feel");
  firstPerson = firstPerson.replace(/\bme can\b/gi, "I can");
  firstPerson = firstPerson.replace(/\bme keep\b/gi, "I keep");
  firstPerson = firstPerson.replace(/\bme\s+([a-z])/gi, "I $1"); // "me want" -> "I want"
  
  // Clean up spacing and punctuation
  firstPerson = firstPerson.replace(/\s+/g, ' ').trim();
  
  statement3 = `I relate to this: ${firstPerson}`;

  return [statement1, statement2, statement3];
}

export function QuadrantInfoPanel() {
  const examplesByQuadrant = useMemo(() => {
    const out: Record<Quadrant, string[]> = {
      high_unpleasant: getExamples('high_unpleasant'),
      high_pleasant: getExamples('high_pleasant'),
      low_unpleasant: getExamples('low_unpleasant'),
      low_pleasant: getExamples('low_pleasant'),
    };
    return out;
  }, []);

  return (
    <View style={styles.panel}>
      <Text variant="labelLarge" style={styles.heading} className="text-white/90">
        Quadrants
      </Text>

      <View style={styles.blocks}>
        {INFO.map((q) => (
          <View key={q.quadrant} style={[styles.block, { borderLeftColor: q.borderColor }]}>
            <Text variant="labelLarge" style={styles.title} className="text-white">
              {q.title}
            </Text>
            <Text variant="bodySmall" style={styles.desc} className="text-white/70">
              {q.description}
            </Text>

            <Text variant="bodySmall" style={styles.examples} className="text-white/80">
              <Text style={styles.examplesPrefix} className="text-white/75">
                Examples:{' '}
              </Text>
              {examplesByQuadrant[q.quadrant].join(', ')}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function SelectedEmotionsPanel({
  hoveredEmotion,
  selectedEmotions,
  maxSelections,
  onRemove,
}: {
  hoveredEmotion: MoodData | null;
  selectedEmotions: MoodData[];
  maxSelections: number;
  onRemove: (id: string) => void;
}) {
  const iStatements = useMemo(() => {
    if (!hoveredEmotion) return [];
    return generateIStatements(hoveredEmotion);
  }, [hoveredEmotion]);

  return (
    <View style={styles.panel}>
      {/* Hovered emotion detail (top) */}
      <View style={styles.hoverTop}>
        {hoveredEmotion ? (
          <>
            <Text variant="titleMedium" style={styles.hoverTitle} className="text-white">
              {hoveredEmotion.label}
            </Text>
            <Text variant="bodyMedium" style={styles.hoverDef} className="text-white/80">
              {hoveredEmotion.definition}
            </Text>
            <Text variant="bodySmall" style={styles.hoverExample} className="text-white/75">
              <Text style={{ fontStyle: 'italic' }}>"{hoveredEmotion.example}"</Text>
            </Text>

            <View style={styles.iStatements}>
              <Text variant="labelMedium" style={styles.iStatementsLabel} className="text-white/70">
                I statements
              </Text>
              {iStatements.map((s, idx) => (
                <Text key={idx} variant="bodyMedium" style={styles.iStatementItem} className="text-white/85">
                  • {s}
                </Text>
              ))}
            </View>
          </>
        ) : (
          <>
            <Text variant="titleMedium" style={styles.hoverTitle} className="text-white">
              Hover a tile
            </Text>
            <Text variant="bodyMedium" style={styles.hoverDef} className="text-white/70">
              Details will appear here.
            </Text>
          </>
        )}
      </View>

      {/* Bottom-aligned selection list */}
      <View style={styles.selectedBottom}>
        <Text variant="labelLarge" style={styles.selectedHeading} className="text-white/90">
          Selected ({selectedEmotions.length}/{maxSelections})
        </Text>

        {selectedEmotions.length === 0 ? (
          <Text variant="bodySmall" style={styles.selectedHint} className="text-white/70">
            Choose up to {maxSelections} emotions.
          </Text>
        ) : (
          <View style={styles.selectedChips}>
            {selectedEmotions.map((e) => (
              <Chip
                key={e.id}
                onClose={() => onRemove(e.id)}
                mode="outlined"
                compact
                style={styles.chip}
                textStyle={styles.chipText}
              >
                {e.label}
              </Chip>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    width: 250,
    height: 720,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 14,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.04)', // neutral background
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  heading: {
    fontWeight: '800',
    marginBottom: 10,
    letterSpacing: 0.2,
    fontSize: 20,
    lineHeight: 24,
  },
  blocks: {
    flex: 1,
    justifyContent: 'space-between',
  },
  block: {
    paddingLeft: 10,
    borderLeftWidth: 3,
  },
  title: {
    fontWeight: '800',
    fontSize: 16,
    lineHeight: 20,
  },
  desc: {
    marginTop: 2,
    lineHeight: 18,
    fontSize: 14,
  },
  examples: {
    marginTop: 6,
    lineHeight: 18,
    fontSize: 14,
  },
  examplesPrefix: {
    fontWeight: '800',
  },
  hoverTop: {
    flex: 1,
    paddingTop: 6,
    paddingBottom: 12,
  },
  hoverTitle: {
    fontWeight: '800',
    fontSize: 18,
    lineHeight: 22,
    marginBottom: 10,
  },
  hoverDef: {
    fontSize: 17,
    lineHeight: 22,
  },
  hoverExample: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 20,
  },
  iStatements: {
    marginTop: 14,
  },
  iStatementsLabel: {
    fontWeight: '800',
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  iStatementItem: {
    lineHeight: 22,
    marginBottom: 6,
  },
  selectedBottom: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  selectedHeading: {
    fontWeight: '800',
    marginBottom: 6,
    fontSize: 18,
    lineHeight: 22,
  },
  selectedHint: {
    lineHeight: 20,
    marginBottom: 2,
    fontSize: 15,
  },
  selectedChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  chip: {
    height: 32,
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderColor: 'rgba(255,255,255,0.18)',
  },
  chipText: {
    fontSize: 14,
  },
});


