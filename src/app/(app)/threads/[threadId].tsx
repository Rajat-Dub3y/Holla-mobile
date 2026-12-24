import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import {
  analyzeIncomingMessage,
  getThread,
  sendDraft,
} from '@/services/threads-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function ThreadScreen() {
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const queryClient = useQueryClient();
  const threadQuery = useQuery({
    queryKey: ['thread', threadId],
    queryFn: () => getThread(threadId),
  });
  const [content, setContent] = useState('');
  const [mode, setMode] = useState<'incoming' | 'draft'>('incoming');

  const mutation = useMutation<unknown>({
    mutationFn: () =>
      mode === 'incoming'
        ? analyzeIncomingMessage(threadId, content.trim())
        : sendDraft(threadId, content.trim()),
    onSuccess: async () => {
      setContent('');
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['thread', threadId] }),
        queryClient.invalidateQueries({ queryKey: ['threads'] }),
        queryClient.invalidateQueries({ queryKey: ['me'] }),
      ]);
    },
  });

  if (threadQuery.isLoading) {
    return <Screen><LoadingState label="Loading conversation" /></Screen>;
  }
  if (threadQuery.isError) {
    return (
      <Screen>
        <ErrorState message={threadQuery.error.message} onRetry={() => void threadQuery.refetch()} />
      </Screen>
    );
  }

  const thread = threadQuery.data?.thread;
  const messages = threadQuery.data?.messages ?? [];

  return (
    <Screen>
      <Stack.Screen options={{ title: thread?.matchLabel ?? 'Conversation' }} />
      <ScrollView contentContainerStyle={styles.messages}>
        {messages.length === 0 ? (
          <Text style={styles.empty}>No messages yet. Add the first message below.</Text>
        ) : (
          messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.bubble,
                message.sender === 'user' && styles.userBubble,
                message.sender === 'coach_annotation' && styles.coachBubble,
              ]}
            >
              {message.sender === 'coach_annotation' ? (
                <Text style={styles.coachLabel}>COACH</Text>
              ) : null}
              <Text style={styles.messageText}>{message.content}</Text>
            </View>
          ))
        )}
      </ScrollView>
      {mutation.isError ? (
        <Text style={styles.error}>{mutation.error instanceof Error ? mutation.error.message : 'Could not send'}</Text>
      ) : null}
      <View style={styles.composer}>
        <Pressable
          onPress={() => router.push({ pathname: '/(app)/import', params: { threadId } })}
          style={styles.importButton}
        >
          <Text style={styles.importText}>Add screenshot</Text>
        </Pressable>
        <View style={styles.segmentRow}>
          <Pressable onPress={() => setMode('incoming')} style={[styles.segment, mode === 'incoming' && styles.segmentSelected]}>
            <Text style={styles.segmentText}>Their message</Text>
          </Pressable>
          <Pressable onPress={() => setMode('draft')} style={[styles.segment, mode === 'draft' && styles.segmentSelected]}>
            <Text style={styles.segmentText}>My draft</Text>
          </Pressable>
        </View>
        <TextInput
          accessibilityLabel={mode === 'incoming' ? 'Their message' : 'My draft'}
          multiline
          onChangeText={setContent}
          placeholder={mode === 'incoming' ? 'Paste their message' : 'Write your reply'}
          style={styles.input}
          value={content}
        />
        <Pressable
          disabled={!content.trim() || mutation.isPending}
          onPress={() => mutation.mutate()}
          style={[styles.sendButton, (!content.trim() || mutation.isPending) && styles.disabled]}
        >
          <Text style={styles.sendLabel}>{mutation.isPending ? 'Working...' : mode === 'incoming' ? 'Analyze' : 'Send draft'}</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  messages: { flexGrow: 1, gap: hollaSpacing.sm, padding: hollaSpacing.lg },
  empty: { color: hollaColors.textMuted, textAlign: 'center', marginTop: hollaSpacing.xl },
  bubble: { alignSelf: 'flex-start', maxWidth: '85%', borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.md },
  userBubble: { alignSelf: 'flex-end', backgroundColor: hollaColors.surfaceMuted },
  coachBubble: { backgroundColor: '#f5fff4', borderColor: hollaColors.secondary },
  coachLabel: { color: hollaColors.secondary, fontFamily: 'monospace', fontSize: 10, marginBottom: hollaSpacing.xs },
  messageText: { color: hollaColors.text },
  error: { color: hollaColors.danger, paddingHorizontal: hollaSpacing.lg },
  composer: { gap: hollaSpacing.sm, borderTopWidth: 1, borderTopColor: hollaColors.border, backgroundColor: hollaColors.surface, padding: hollaSpacing.md },
  importButton: { minHeight: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.sm },
  importText: { color: hollaColors.secondary, fontWeight: '700' },
  segmentRow: { flexDirection: 'row', gap: hollaSpacing.sm },
  segment: { flex: 1, alignItems: 'center', borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.sm, padding: hollaSpacing.sm },
  segmentSelected: { backgroundColor: hollaColors.surfaceMuted, borderColor: hollaColors.secondary },
  segmentText: { color: hollaColors.text, fontWeight: '600' },
  input: { minHeight: 56, maxHeight: 120, borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.md, padding: hollaSpacing.md },
  sendButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  sendLabel: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
});

