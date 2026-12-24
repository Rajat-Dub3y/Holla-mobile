import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Screen } from '@/components/screen';
import { askCoach } from '@/services/learning-service';
import { ApiError } from '@/services/api-client';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function QnaScreen() {
  const [question, setQuestion] = useState('');
  const mutation = useMutation({
    mutationFn: () => askCoach(question.trim()),
  });

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <Text style={styles.title}>Coach Q&A</Text>
        <Text style={styles.subtitle}>Ask a practical question about dating and conversation skills.</Text>
        <TextInput
          accessibilityLabel="Question for coach"
          multiline
          onChangeText={setQuestion}
          placeholder="What should I ask..."
          style={styles.input}
          value={question}
        />
        {mutation.isError ? (
          <Text style={styles.error}>
            {mutation.error instanceof ApiError && mutation.error.status === 402
              ? 'You are out of learning credits.'
              : mutation.error instanceof Error ? mutation.error.message : 'Could not get answer'}
          </Text>
        ) : null}
        {mutation.data ? (
          <View style={styles.answerCard}>
            <Text style={styles.answerLabel}>COACH</Text>
            <Text style={styles.answer}>{mutation.data.answer}</Text>
          </View>
        ) : null}
        <Pressable
          disabled={!question.trim() || mutation.isPending}
          onPress={() => mutation.mutate()}
          style={[styles.button, (!question.trim() || mutation.isPending) && styles.disabled]}
        >
          <Text style={styles.buttonText}>{mutation.isPending ? 'Thinking...' : 'Ask coach'}</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.lg, padding: hollaSpacing.xl },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 30, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted },
  input: { minHeight: 120, borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.md, backgroundColor: hollaColors.surface, padding: hollaSpacing.md, textAlignVertical: 'top' },
  error: { color: hollaColors.danger },
  answerCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, borderWidth: 1, borderColor: hollaColors.secondary, backgroundColor: '#f5fff4', padding: hollaSpacing.lg },
  answerLabel: { color: hollaColors.secondary, fontFamily: 'monospace', fontSize: 10 },
  answer: { color: hollaColors.text, lineHeight: 22 },
  button: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  buttonText: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
});

