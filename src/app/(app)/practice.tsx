import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { getMe } from '@/services/profile-service';
import { practiceTurn } from '@/services/learning-service';
import { ApiError } from '@/services/api-client';
import { PracticeMessage } from '@/types/learning';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function PracticeScreen() {
  const meQuery = useQuery({ queryKey: ['me'], queryFn: getMe });
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<PracticeMessage[]>([]);
  const [coachFeedback, setCoachFeedback] = useState<string | null>(null);

  const personaDescription = meQuery.data
    ? [
        meQuery.data.persona?.personaId,
        meQuery.data.persona?.communicationStyle,
        meQuery.data.persona?.focusArea,
      ].filter(Boolean).join(', ')
    : '';

  const mutation = useMutation({
    mutationFn: () => practiceTurn(personaDescription || 'General dating conversation', messages, message.trim()),
    onSuccess: (result) => {
      setMessages((current) => [
        ...current,
        { sender: 'user', content: message.trim() },
        { sender: 'match', content: result.herReply },
      ]);
      setCoachFeedback(result.coachFeedback);
      setMessage('');
    },
  });

  if (meQuery.isLoading) return <Screen><LoadingState label="Loading practice" /></Screen>;
  if (meQuery.isError) {
    return <Screen><ErrorState message={meQuery.error.message} onRetry={() => void meQuery.refetch()} /></Screen>;
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Practice</Text>
        <Text style={styles.subtitle}>Conversation role-play</Text>
      </View>
      <ScrollView contentContainerStyle={styles.messages}>
        {messages.length === 0 ? (
          <Text style={styles.empty}>Send a message to start a practice conversation.</Text>
        ) : (
          messages.map((item, index) => (
            <View key={`${item.sender}-${index}`} style={[styles.bubble, item.sender === 'user' && styles.userBubble]}>
              <Text style={styles.bubbleText}>{item.content}</Text>
            </View>
          ))
        )}
        {coachFeedback ? (
          <View style={styles.feedbackCard}>
            <Text style={styles.feedbackLabel}>COACH</Text>
            <Text style={styles.feedbackText}>{coachFeedback}</Text>
          </View>
        ) : null}
        {mutation.isError ? (
          <Text style={styles.error}>
            {mutation.error instanceof ApiError && mutation.error.status === 402
              ? 'You are out of learning credits.'
              : mutation.error instanceof Error ? mutation.error.message : 'Practice turn failed'}
          </Text>
        ) : null}
      </ScrollView>
      <View style={styles.composer}>
        <TextInput
          accessibilityLabel="Practice message"
          multiline
          onChangeText={setMessage}
          placeholder="Say something..."
          style={styles.input}
          value={message}
        />
        <Pressable
          disabled={!message.trim() || mutation.isPending}
          onPress={() => mutation.mutate()}
          style={[styles.button, (!message.trim() || mutation.isPending) && styles.disabled]}
        >
          <Text style={styles.buttonText}>{mutation.isPending ? 'Thinking...' : 'Send'}</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { gap: hollaSpacing.xs, padding: hollaSpacing.xl, paddingBottom: hollaSpacing.sm },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 30, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted },
  messages: { flexGrow: 1, gap: hollaSpacing.md, padding: hollaSpacing.lg },
  empty: { color: hollaColors.textMuted, textAlign: 'center', marginTop: hollaSpacing.xl },
  bubble: { alignSelf: 'flex-start', maxWidth: '85%', borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.md },
  userBubble: { alignSelf: 'flex-end', backgroundColor: hollaColors.surfaceMuted },
  bubbleText: { color: hollaColors.text },
  feedbackCard: { gap: hollaSpacing.xs, borderRadius: hollaRadius.md, backgroundColor: '#f5fff4', borderWidth: 1, borderColor: hollaColors.secondary, padding: hollaSpacing.md },
  feedbackLabel: { color: hollaColors.secondary, fontFamily: 'monospace', fontSize: 10 },
  feedbackText: { color: hollaColors.text },
  error: { color: hollaColors.danger },
  composer: { gap: hollaSpacing.sm, borderTopWidth: 1, borderTopColor: hollaColors.border, backgroundColor: hollaColors.surface, padding: hollaSpacing.md },
  input: { minHeight: 56, borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.md, padding: hollaSpacing.md },
  button: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  buttonText: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
});

