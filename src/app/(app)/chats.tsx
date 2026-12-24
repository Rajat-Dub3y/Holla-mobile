import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { EmptyState, ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { createThread, getThreads } from '@/services/threads-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function ChatsScreen() {
  const queryClient = useQueryClient();
  const threadsQuery = useQuery({ queryKey: ['threads'], queryFn: getThreads });
  const [creating, setCreating] = useState(false);
  const [matchLabel, setMatchLabel] = useState('');
  const [whoOpened, setWhoOpened] = useState<'her' | 'him'>('her');
  const [createError, setCreateError] = useState<string | null>(null);

  const createMutation = useMutation({
    mutationFn: () => createThread(matchLabel.trim(), whoOpened),
    onSuccess: async ({ thread }) => {
      await queryClient.invalidateQueries({ queryKey: ['threads'] });
      setCreating(false);
      setMatchLabel('');
      router.push(`/(app)/threads/${thread.id}`);
    },
    onError: (error) => setCreateError(error instanceof Error ? error.message : 'Could not create conversation'),
  });

  if (threadsQuery.isLoading) {
    return <Screen><LoadingState label="Loading conversations" /></Screen>;
  }
  if (threadsQuery.isError) {
    return (
      <Screen>
        <ErrorState message={threadsQuery.error.message} onRetry={() => void threadsQuery.refetch()} />
      </Screen>
    );
  }

  const threads = threadsQuery.data?.threads ?? [];

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Conversations</Text>
          <Pressable onPress={() => setCreating(true)} style={styles.addButton}>
            <Text style={styles.addLabel}>New</Text>
          </Pressable>
        </View>

        {creating ? (
          <View style={styles.createCard}>
            <Text style={styles.createTitle}>New conversation</Text>
            <TextInput
              accessibilityLabel="Match name"
              onChangeText={setMatchLabel}
              placeholder="Match name"
              style={styles.input}
              value={matchLabel}
            />
            <View style={styles.segmentRow}>
              {(['her', 'him'] as const).map((option) => (
                <Pressable
                  key={option}
                  onPress={() => setWhoOpened(option)}
                  style={[styles.segment, whoOpened === option && styles.segmentSelected]}
                >
                  <Text style={styles.segmentText}>{option === 'her' ? 'She opened' : 'I opened'}</Text>
                </Pressable>
              ))}
            </View>
            {createError ? <Text style={styles.error}>{createError}</Text> : null}
            <Pressable
              disabled={!matchLabel.trim() || createMutation.isPending}
              onPress={() => createMutation.mutate()}
              style={[styles.createButton, (!matchLabel.trim() || createMutation.isPending) && styles.disabled]}
            >
              <Text style={styles.createButtonText}>Create conversation</Text>
            </Pressable>
            <Pressable onPress={() => setCreating(false)}>
              <Text style={styles.cancel}>Cancel</Text>
            </Pressable>
          </View>
        ) : null}

        {threads.length === 0 ? (
          <EmptyState
            title="Start your first conversation"
            message="Create a thread for a match and add messages."
            actionLabel="New conversation"
            onAction={() => setCreating(true)}
          />
        ) : (
          threads.map((thread) => (
            <Pressable
              key={thread.id}
              onPress={() => router.push(`/(app)/threads/${thread.id}`)}
              style={styles.threadCard}
            >
              <Text style={styles.threadName}>{thread.matchLabel}</Text>
              <Text numberOfLines={2} style={styles.preview}>
                {thread.preview || 'No messages yet'}
              </Text>
            </Pressable>
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.md, padding: hollaSpacing.xl },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: hollaSpacing.sm },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 30, fontWeight: '700' },
  addButton: { backgroundColor: hollaColors.primary, borderRadius: hollaRadius.pill, paddingHorizontal: hollaSpacing.lg, paddingVertical: hollaSpacing.sm },
  addLabel: { color: hollaColors.surface, fontWeight: '700' },
  createCard: { gap: hollaSpacing.md, backgroundColor: hollaColors.surface, borderRadius: hollaRadius.lg, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  createTitle: { color: hollaColors.text, fontSize: 18, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.sm, padding: hollaSpacing.md, backgroundColor: hollaColors.surface },
  segmentRow: { flexDirection: 'row', gap: hollaSpacing.sm },
  segment: { flex: 1, alignItems: 'center', borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.sm, padding: hollaSpacing.md },
  segmentSelected: { backgroundColor: hollaColors.surfaceMuted, borderColor: hollaColors.secondary },
  segmentText: { color: hollaColors.text, fontWeight: '600' },
  createButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  createButtonText: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
  cancel: { color: hollaColors.secondary, textAlign: 'center', fontWeight: '700' },
  error: { color: hollaColors.danger },
  threadCard: { gap: hollaSpacing.xs, backgroundColor: hollaColors.surface, borderRadius: hollaRadius.md, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  threadName: { color: hollaColors.text, fontWeight: '700' },
  preview: { color: hollaColors.textMuted },
});

