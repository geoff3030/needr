import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

interface NavigationButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  showBack?: boolean;
  loading?: boolean;
}

export function NavigationButtons({
  onBack,
  onNext,
  nextLabel = 'Next',
  nextDisabled = false,
  showBack = true,
  loading = false,
}: NavigationButtonsProps) {
  return (
    <View style={styles.container}>
      {showBack && onBack ? (
        <Button
          mode="outlined"
          onPress={onBack}
          style={styles.button}
          contentStyle={styles.buttonContent}
          accessibilityLabel="Go back"
        >
          Back
        </Button>
      ) : (
        <View style={styles.button} />
      )}
      {onNext && (
        <Button
          mode="contained"
          onPress={onNext}
          disabled={nextDisabled}
          loading={loading}
          style={styles.button}
          contentStyle={styles.buttonContent}
          accessibilityLabel={nextLabel}
        >
          {nextLabel}
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 24,
    gap: 16,
  },
  button: {
    flex: 1,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});

