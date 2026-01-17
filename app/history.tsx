import React from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { Text, useTheme, Card, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { ScreenWrapper } from '../src/components';
import { useAppStore } from '../src/store/useAppStore';
import { getEmotionById } from '../src/data/emotionsGrid';
import type { SessionLog } from '../src/types';

export default function HistoryScreen() {
  const router = useRouter();
  const theme = useTheme();
  const history = useAppStore((state) => state.history);
  const isHistoryLoaded = useAppStore((state) => state.isHistoryLoaded);
  const resetFlow = useAppStore((state) => state.resetFlow);

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const getEmotionLabels = (emotionIds: string[]) => {
    return emotionIds
      .map((id) => getEmotionById(id)?.label)
      .filter(Boolean)
      .join(', ');
  };

  const handleStartNew = () => {
    resetFlow();
    router.push('/emotions');
  };

  const renderSession = ({ item }: { item: SessionLog }) => (
    <Pressable
      onPress={() => router.push(`/session/${item.id}`)}
      accessibilityRole="button"
      accessibilityLabel={`Session from ${formatDate(item.timestamp)}`}
      accessibilityHint="Tap to view session details"
    >
      {({ pressed }) => (
        <Card
          style={[
            styles.sessionCard,
            {
              backgroundColor: theme.colors.surface,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <Card.Content>
            <Text variant="labelMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              {formatDate(item.timestamp)}
            </Text>
            <Text
              variant="titleSmall"
              style={[styles.emotionsText, { color: theme.colors.onSurface }]}
              numberOfLines={1}
            >
              {getEmotionLabels(item.selectedEmotionIds)}
            </Text>
            {item.reflection && (
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.onSurfaceVariant }}
                numberOfLines={2}
              >
                "{item.reflection}"
              </Text>
            )}
          </Card.Content>
        </Card>
      )}
    </Pressable>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text
        variant="titleMedium"
        style={[styles.emptyTitle, { color: theme.colors.onSurfaceVariant }]}
      >
        No sessions yet
      </Text>
      <Text
        variant="bodyMedium"
        style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}
      >
        Complete your first session to start building your history.
      </Text>
      <Button
        mode="contained"
        onPress={handleStartNew}
        style={styles.startButton}
        contentStyle={styles.buttonContent}
      >
        Start New Session
      </Button>
    </View>
  );

  if (!isHistoryLoaded) {
    return (
      <ScreenWrapper scrollable={false}>
        <View style={styles.loadingContainer}>
          <Text variant="bodyLarge" style={{ color: theme.colors.onSurfaceVariant }}>
            Loading history...
          </Text>
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper scrollable={false}>
      <View style={styles.header}>
        <Text
          variant="titleLarge"
          style={[styles.title, { color: theme.colors.onBackground }]}
          accessibilityRole="header"
        >
          Your History
        </Text>
        {history.length > 0 && (
          <Button mode="contained-tonal" onPress={handleStartNew} compact>
            New Session
          </Button>
        )}
      </View>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderSession}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={history.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
        accessibilityLabel="Session history list"
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: '600',
  },
  list: {
    gap: 12,
    paddingBottom: 24,
  },
  sessionCard: {
    borderRadius: 12,
    marginBottom: 12,
  },
  emotionsText: {
    marginVertical: 4,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyList: {
    flex: 1,
  },
  emptyTitle: {
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    marginBottom: 24,
  },
  startButton: {
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
});
