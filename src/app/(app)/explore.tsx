import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { getProfileInsights } from '@/services/insights-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function CoachScreen() {
  const insightsQuery = useQuery({
    queryKey: ['profile-insights'],
    queryFn: getProfileInsights,
  });

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>COACH</Text>
        <Text style={styles.title}>What do you want to work on?</Text>
        <Text style={styles.subtitle}>Get coaching for a real conversation or practice in a low-stakes scenario.</Text>

        <Pressable onPress={() => router.push('/(app)/chats')} style={styles.featureCard}>
          <Text style={styles.featureTitle}>Coach an alive conversation</Text>
          <Text style={styles.featureCopy}>Paste context and get real-time coaching.</Text>
          <Text style={styles.arrow}>Open conversations →</Text>
        </Pressable>

        <View style={styles.toolGrid}>
          <Pressable onPress={() => router.push('/(app)/practice')} style={styles.toolCard}>
            <Text style={styles.toolTitle}>Practice scenarios</Text>
            <Text style={styles.toolCopy}>Role-play a match and receive feedback.</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(app)/quiz')} style={styles.toolCard}>
            <Text style={styles.toolTitle}>Quick-read quiz</Text>
            <Text style={styles.toolCopy}>Practice reading dating signals.</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/(app)/qna')} style={styles.toolCard}>
            <Text style={styles.toolTitle}>Coach Q&A</Text>
            <Text style={styles.toolCopy}>Ask a practical dating question.</Text>
          </Pressable>
        </View>

        <Text style={styles.sectionTitle}>Personal recommendations</Text>
        {insightsQuery.isLoading ? <LoadingState label="Loading recommendations" /> : null}
        {insightsQuery.isError ? (
          <ErrorState message={insightsQuery.error.message} onRetry={() => void insightsQuery.refetch()} />
        ) : null}
        {insightsQuery.data?.insights.map((insight) => (
          <View key={insight.id} style={styles.insightCard}>
            <Text style={styles.insightCategory}>{insight.category}</Text>
            <Text style={styles.insightTitle}>{insight.title}</Text>
            <Text style={styles.insightBody}>
              {insight.isLocked && !insight.body ? 'Upgrade to unlock this insight.' : insight.body}
            </Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.lg, padding: hollaSpacing.xl },
  eyebrow: { color: hollaColors.primary, fontFamily: 'monospace', fontSize: 11 },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 34, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted, lineHeight: 22 },
  featureCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, borderWidth: 1, borderColor: hollaColors.border, backgroundColor: hollaColors.surface, padding: hollaSpacing.xl },
  featureTitle: { color: hollaColors.text, fontFamily: 'serif', fontSize: 20, fontWeight: '700' },
  featureCopy: { color: hollaColors.textMuted },
  arrow: { color: hollaColors.secondary, fontWeight: '700' },
  toolGrid: { gap: hollaSpacing.md },
  toolCard: { gap: hollaSpacing.xs, borderRadius: hollaRadius.md, borderWidth: 1, borderColor: hollaColors.border, backgroundColor: hollaColors.surfaceMuted, padding: hollaSpacing.lg },
  toolTitle: { color: hollaColors.text, fontSize: 18, fontWeight: '700' },
  toolCopy: { color: hollaColors.textMuted },
  sectionTitle: { color: hollaColors.text, fontFamily: 'serif', fontSize: 24, fontWeight: '700', marginTop: hollaSpacing.md },
  insightCard: { gap: hollaSpacing.xs, borderRadius: hollaRadius.md, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  insightCategory: { color: hollaColors.primary, fontFamily: 'monospace', fontSize: 10 },
  insightTitle: { color: hollaColors.text, fontWeight: '700' },
  insightBody: { color: hollaColors.textMuted, lineHeight: 20 },
});

