import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text
        variant="labelMedium"
        style={[styles.text, { color: theme.colors.onSurfaceVariant }]}
        accessibilityLabel={`Step ${currentStep} of ${totalSteps}`}
      >
        Step {currentStep} of {totalSteps}
      </Text>
      <View style={styles.dotsContainer}>
        {Array.from({ length: totalSteps }, (_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index + 1 <= currentStep
                    ? theme.colors.primary
                    : theme.colors.outlineVariant,
              },
            ]}
            accessibilityElementsHidden
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  text: {
    marginBottom: 8,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

