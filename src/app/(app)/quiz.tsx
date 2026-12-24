import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { answerQuiz, getQuiz } from '@/services/learning-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function QuizScreen() {
  const quizQuery = useQuery({ queryKey: ['quiz'], queryFn: getQuiz });
  const [selected, setSelected] = useState<string | null>(null);
  const answerMutation = useMutation({
    mutationFn: (optionId: string) => answerQuiz(quizQuery.data!.id, optionId),
  });

  if (quizQuery.isLoading) return <Screen><LoadingState label="Loading quiz" /></Screen>;
  if (quizQuery.isError) {
    return <Screen><ErrorState message={quizQuery.error.message} onRetry={() => void quizQuery.refetch()} /></Screen>;
  }

  const scenario = quizQuery.data!;
  const answer = answerMutation.data;

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <Text style={styles.title}>Quick read</Text>
        <View style={styles.scenarioCard}>
          <Text style={styles.label}>HER MESSAGE</Text>
          <Text style={styles.message}>{scenario.herMessage}</Text>
        </View>
        {scenario.options.map((option) => (
          <Pressable
            key={option.id}
            onPress={() => {
              setSelected(option.id);
              answerMutation.reset();
            }}
            style={[styles.option, selected === option.id && styles.optionSelected]}
          >
            <Text style={styles.optionText}>{option.text}</Text>
          </Pressable>
        ))}
        {answerMutation.isError ? (
          <Text style={styles.error}>{answerMutation.error instanceof Error ? answerMutation.error.message : 'Could not submit answer'}</Text>
        ) : null}
        {answer ? (
          <View style={[styles.result, answer.correct ? styles.correct : styles.incorrect]}>
            <Text style={styles.resultTitle}>{answer.correct ? 'Correct' : 'Not quite'}</Text>
            <Text style={styles.resultText}>{answer.explanation}</Text>
          </View>
        ) : (
          <Pressable
            disabled={!selected || answerMutation.isPending}
            onPress={() => selected && answerMutation.mutate(selected)}
            style={[styles.button, (!selected || answerMutation.isPending) && styles.disabled]}
          >
            <Text style={styles.buttonText}>{answerMutation.isPending ? 'Checking...' : 'Check answer'}</Text>
          </Pressable>
        )}
        {answer ? (
          <Pressable
            onPress={() => {
              setSelected(null);
              answerMutation.reset();
              void quizQuery.refetch();
            }}
            style={styles.nextButton}
          >
            <Text style={styles.nextText}>Next question</Text>
          </Pressable>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.md, padding: hollaSpacing.xl },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 30, fontWeight: '700', marginBottom: hollaSpacing.sm },
  scenarioCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.xl },
  label: { color: hollaColors.primary, fontFamily: 'monospace', fontSize: 10 },
  message: { color: hollaColors.text, fontFamily: 'serif', fontSize: 22 },
  option: { borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.md, backgroundColor: hollaColors.surface, padding: hollaSpacing.lg },
  optionSelected: { borderColor: hollaColors.secondary, backgroundColor: hollaColors.surfaceMuted },
  optionText: { color: hollaColors.text },
  error: { color: hollaColors.danger },
  result: { gap: hollaSpacing.xs, borderRadius: hollaRadius.md, padding: hollaSpacing.lg },
  correct: { backgroundColor: '#f5fff4' },
  incorrect: { backgroundColor: '#ffede8' },
  resultTitle: { color: hollaColors.text, fontWeight: '700' },
  resultText: { color: hollaColors.textMuted },
  button: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  buttonText: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
  nextButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  nextText: { color: hollaColors.secondary, fontWeight: '700' },
});

