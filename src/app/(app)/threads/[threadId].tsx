import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { ScrollViewInstance } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { ApiError } from '@/services/api-client';
import {
  archiveThread,
  analyzeIncomingMessage,
  getThread,
  getDraftFeedback,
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
  const [draftFeedback, setDraftFeedback] = useState<string | null>(null);
  const messagesRef = useRef<ScrollViewInstance>(null);
  const messages = threadQuery.data?.messages ?? [];

  const feedbackMutation = useMutation({
    mutationFn: () => getDraftFeedback(threadId, content.trim()),
    onSuccess: (result) => setDraftFeedback(result.feedback),
  });
  const archiveMutation = useMutation({
    mutationFn: () => archiveThread(threadId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['threads'] });
      router.replace('/(app)/chats');
    },
  });

  useEffect(() => {
    messagesRef.current?.scrollToEnd({ animated: true });
  }, [messages.length]);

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
  return (
    <Screen style={styles.screen}>
      <Stack.Screen options={{ title: thread?.matchLabel ?? 'Conversation' }} />
      <Pressable onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <Pressable
        onPress={() => archiveMutation.mutate()}
        disabled={archiveMutation.isPending}
        style={styles.archiveButton}
      >
        <Text style={styles.archiveText}>{archiveMutation.isPending ? 'Archiving...' : 'Archive'}</Text>
      </Pressable>
      <KeyboardAvoidingView
        style={styles.keyboardAvoiding}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
      <ScrollView ref={messagesRef} contentContainerStyle={styles.messages}>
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
              {typeof message.metadata?.nextStepPrompt === 'string' ? (
                <Text style={styles.nextMove}>NEXT MOVE: {message.metadata.nextStepPrompt}</Text>
              ) : null}
              {typeof message.metadata?.encouragement === 'string' ? (
                <Text style={styles.nextMove}>ENCOURAGEMENT: {message.metadata.encouragement}</Text>
              ) : null}
            </View>
          ))
        )}
      </ScrollView>
      {mutation.isError ? (
        mutation.error instanceof ApiError && mutation.error.status === 402 ? (
          <Text style={styles.error}>You are out of analyze credits. Your available balance can be checked on the Plans screen.</Text>
        ) : (
          <Text style={styles.error}>{mutation.error instanceof Error ? mutation.error.message : 'Could not send'}</Text>
        )
      ) : null}
      <View style={styles.composer}>
        <Pressable
          onPress={() => router.push({ pathname: '/(app)/import', params: { threadId } })}
          style={styles.importButton}
        >
          <Text style={styles.importText}>Add screenshot</Text>
        </Pressable>
        <View style={styles.segmentRow}>
          <Pressable onPress={() => { setMode('incoming'); setDraftFeedback(null); }} style={[styles.segment, mode === 'incoming' && styles.segmentSelected]}>
            <Text style={styles.segmentText}>Their message</Text>
          </Pressable>
          <Pressable onPress={() => { setMode('draft'); setDraftFeedback(null); }} style={[styles.segment, mode === 'draft' && styles.segmentSelected]}>
            <Text style={styles.segmentText}>My draft</Text>
          </Pressable>
        </View>
        <TextInput
          accessibilityLabel={mode === 'incoming' ? 'Their message' : 'My draft'}
          multiline
          onChangeText={(text) => { setContent(text); setDraftFeedback(null); }}
          placeholder={mode === 'incoming' ? 'Paste their message' : 'Write your reply'}
          style={styles.input}
          value={content}
        />
        {draftFeedback ? (
          <View style={styles.feedbackCard}>
            <Text style={styles.feedbackLabel}>DRAFT FEEDBACK</Text>
            <Text style={styles.feedbackText}>{draftFeedback}</Text>
          </View>
        ) : null}
        {mode === 'draft' ? (
          <Pressable
            disabled={!content.trim() || feedbackMutation.isPending}
            onPress={() => feedbackMutation.mutate()}
            style={[styles.feedbackButton, (!content.trim() || feedbackMutation.isPending) && styles.disabled]}
          >
            <Text style={styles.feedbackButtonText}>{feedbackMutation.isPending ? 'Checking draft...' : 'Check draft'}</Text>
          </Pressable>
        ) : null}
        <Pressable
          disabled={!content.trim() || mutation.isPending}
          onPress={() => mutation.mutate()}
          style={[styles.sendButton, (!content.trim() || mutation.isPending) && styles.disabled]}
        >
          <Text style={styles.sendLabel}>{mutation.isPending ? 'Working...' : mode === 'incoming' ? 'Analyze' : 'Send draft'}</Text>
        </Pressable>
      </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  keyboardAvoiding: { flex: 1 },
  backButton: { alignSelf: 'flex-start', marginHorizontal: hollaSpacing.lg, marginTop: hollaSpacing.sm },
  backText: { color: hollaColors.secondary, fontWeight: '700' },
  archiveButton: { alignSelf: 'flex-end', marginHorizontal: hollaSpacing.lg, marginTop: hollaSpacing.sm },
  archiveText: { color: hollaColors.secondary, fontWeight: '700' },
  messages: { flexGrow: 1, gap: hollaSpacing.sm, padding: hollaSpacing.lg },
  empty: { color: hollaColors.textMuted, textAlign: 'center', marginTop: hollaSpacing.xl },
  bubble: { alignSelf: 'flex-start', maxWidth: '85%', borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.md },
  userBubble: { alignSelf: 'flex-end', backgroundColor: hollaColors.surfaceMuted },
  coachBubble: { backgroundColor: '#f5fff4', borderColor: hollaColors.secondary },
  coachLabel: { color: hollaColors.secondary, fontFamily: 'monospace', fontSize: 10, marginBottom: hollaSpacing.xs },
  messageText: { color: hollaColors.text },
  nextMove: { color: hollaColors.secondary, fontSize: 12, marginTop: hollaSpacing.xs },
  error: { color: hollaColors.danger, paddingHorizontal: hollaSpacing.lg },
  composer: { gap: hollaSpacing.sm, borderTopWidth: 1, borderTopColor: hollaColors.border, backgroundColor: hollaColors.surface, padding: hollaSpacing.md },
  importButton: { minHeight: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.sm },
  importText: { color: hollaColors.secondary, fontWeight: '700' },
  feedbackCard: { gap: hollaSpacing.xs, borderRadius: hollaRadius.md, backgroundColor: '#f5fff4', borderWidth: 1, borderColor: hollaColors.secondary, padding: hollaSpacing.md },
  feedbackLabel: { color: hollaColors.secondary, fontFamily: 'monospace', fontSize: 10 },
  feedbackText: { color: hollaColors.text },
  feedbackButton: { minHeight: 40, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: hollaColors.secondary, borderRadius: hollaRadius.sm },
  feedbackButtonText: { color: hollaColors.secondary, fontWeight: '700' },
  segmentRow: { flexDirection: 'row', gap: hollaSpacing.sm },
  segment: { flex: 1, alignItems: 'center', borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.sm, padding: hollaSpacing.sm },
  segmentSelected: { backgroundColor: hollaColors.surfaceMuted, borderColor: hollaColors.secondary },
  segmentText: { color: hollaColors.text, fontWeight: '600' },
  input: { minHeight: 56, maxHeight: 120, borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.md, padding: hollaSpacing.md },
  sendButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  sendLabel: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
});

