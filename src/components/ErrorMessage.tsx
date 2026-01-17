import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { Snackbar, Text, useTheme } from 'react-native-paper';

interface ErrorMessageProps {
  message: string | null;
  onDismiss: () => void;
  duration?: number;
}

export function ErrorMessage({ message, onDismiss, duration = 3000 }: ErrorMessageProps) {
  const theme = useTheme();

  useEffect(() => {
    if (message) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onDismiss]);

  return (
    <Snackbar
      visible={!!message}
      onDismiss={onDismiss}
      duration={duration}
      style={[styles.snackbar, { backgroundColor: theme.colors.errorContainer }]}
      action={{
        label: 'Dismiss',
        onPress: onDismiss,
      }}
    >
      <Text style={{ color: theme.colors.onErrorContainer }}>{message}</Text>
    </Snackbar>
  );
}

const styles = StyleSheet.create({
  snackbar: {
    marginBottom: 16,
  },
});

