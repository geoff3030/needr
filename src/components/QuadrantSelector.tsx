import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import type { Quadrant } from '../data/moodMeter';

type QuadrantTile = {
  quadrant: Quadrant;
  title: string;
  // Tailwind classes
  bgClass: string;
  borderClass: string;
  textClass: string;
};

const TILES: QuadrantTile[] = [
  {
    quadrant: 'high_unpleasant',
    title: 'High Energy Unpleasant',
    bgClass: 'bg-[#2a0e10]',
    borderClass: 'border-[#ef5350]',
    textClass: 'text-[#ffc1bf]',
  },
  {
    quadrant: 'high_pleasant',
    title: 'High Energy Pleasant',
    bgClass: 'bg-[#2a2306]',
    borderClass: 'border-[#fdd835]',
    textClass: 'text-[#fff2a6]',
  },
  {
    quadrant: 'low_unpleasant',
    title: 'Low Energy Unpleasant',
    bgClass: 'bg-[#0b1d2f]',
    borderClass: 'border-[#42a5f5]',
    textClass: 'text-[#b9dcff]',
  },
  {
    quadrant: 'low_pleasant',
    title: 'Low Energy Pleasant',
    bgClass: 'bg-[#0c2314]',
    borderClass: 'border-[#66bb6a]',
    textClass: 'text-[#c7f4c9]',
  },
];

export function QuadrantSelector({
  onSelectQuadrant,
  selectedCounts,
}: {
  onSelectQuadrant: (q: Quadrant) => void;
  selectedCounts?: Partial<Record<Quadrant, number>>;
}) {
  return (
    <View
      className="w-[720px] h-[720px] grid grid-cols-2 grid-rows-2"
      style={styles.container}
    >
      {TILES.map((t) => {
        const count = selectedCounts?.[t.quadrant] ?? 0;
        return (
          <Pressable
            key={t.quadrant}
            onPress={() => onSelectQuadrant(t.quadrant)}
            accessibilityRole="button"
            accessibilityLabel={t.title}
            className={[
              'w-[360px] h-[360px] border-2 items-center justify-center relative',
              t.bgClass,
              t.borderClass,
              'transition-all duration-200 ease-out',
              'hover:scale-[1.01] hover:shadow-2xl',
              'active:scale-[0.995]',
            ].join(' ')}
            style={({ hovered, pressed }) => [
              styles.tileBase,
              // Fallback colors when Tailwind isn't active
              t.quadrant === 'high_unpleasant'
                ? styles.red
                : t.quadrant === 'high_pleasant'
                  ? styles.yellow
                  : t.quadrant === 'low_unpleasant'
                    ? styles.blue
                    : styles.green,
              hovered ? styles.tileHover : null,
              pressed ? styles.tilePressed : null,
            ]}
          >
            <Text
              variant="headlineSmall"
              className={[t.textClass, 'font-bold text-center px-6'].join(' ')}
              style={styles.title}
            >
              {t.title}
            </Text>

            {count > 0 && (
              <View
                className="absolute top-4 right-4 bg-black/40 px-3 py-1 rounded-full border border-white/10"
                style={styles.badge}
              >
                <Text variant="labelMedium" className="text-white font-semibold">
                  {count} selected
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 720,
    height: 720,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tileBase: {
    width: 360,
    height: 360,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  // Deep quadrant backgrounds + matching borders
  red: { backgroundColor: '#2a0e10', borderColor: '#ef5350' },
  yellow: { backgroundColor: '#2a2306', borderColor: '#fdd835' },
  blue: { backgroundColor: '#0b1d2f', borderColor: '#42a5f5' },
  green: { backgroundColor: '#0c2314', borderColor: '#66bb6a' },
  tileHover: {
    transform: [{ scale: 1.01 }],
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  tilePressed: {
    transform: [{ scale: 0.995 }],
    shadowOpacity: 0.15,
  },
  title: {
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 34,
    lineHeight: 40,
    paddingHorizontal: 24,
  },
  badge: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
});


