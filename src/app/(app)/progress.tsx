import { useQuery } from '@tanstack/react-query';
import { StyleSheet, Text, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { getProfileInsights } from '@/services/insights-service';
import { getMe } from '@/services/profile-service';
import { getThreads } from '@/services/threads-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function ProgressScreen() {
  const meQuery = useQuery({ queryKey: ['me'], queryFn: getMe });
  const threadsQuery = useQuery({ queryKey: ['threads'], queryFn: getThreads });
  const insightsQuery = useQuery({
    queryKey: ['profile-insights'],
    queryFn: getProfileInsights,
  });

  if (meQuery.isLoading || threadsQuery.isLoading || insightsQuery.isLoading) {
    return <Screen><LoadingState label="Loading your progress" /></Screen>;
  }
  if (meQuery.isError) {
    return <Screen><ErrorState message={meQuery.error.message} onRetry={() => void meQuery.refetch()} /></Screen>;
  }

  const threads = threadsQuery.data?.threads ?? [];
  const activeThreads = threads.filter((thread) => thread.status === 'active').length;
  const insights = insightsQuery.data?.insights ?? [];

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>GROWTH VIEW</Text>
        <Text style={styles.title}>What your coach noticed</Text>
        <Text style={styles.subtitle}>Current account and conversation data available to the app.</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{meQuery.data?.creditBalance?.analyzeCreditsRemaining ?? 0}</Text>
            <Text style={styles.statLabel}>Analyze credits</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{meQuery.data?.creditBalance?.learningCreditsRemaining ?? 0}</Text>
            <Text style={styles.statLabel}>Learning credits</Text>
          </View>
        </View>

        <View style={styles.statCardWide}>
          <Text style={styles.statValue}>{activeThreads}</Text>
          <Text style={styles.statLabel}>Active conversations</Text>
        </View>

        {threadsQuery.isError ? (
          <ErrorState message={threadsQuery.error.message} onRetry={() => void threadsQuery.refetch()} />
        ) : null}

        <Text style={styles.sectionTitle}>Coach insights</Text>
        {insightsQuery.isError ? (
          <ErrorState message={insightsQuery.error.message} onRetry={() => void insightsQuery.refetch()} />
        ) : insights.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No insights are available yet. More conversation data may unlock recommendations.</Text>
          </View>
        ) : (
          insights.map((insight) => (
            <View key={insight.id} style={styles.insightCard}>
              <Text style={styles.category}>{insight.category}</Text>
              <Text style={styles.insightTitle}>{insight.title}</Text>
              {insight.body ? <Text style={styles.insightBody}>{insight.body}</Text> : (
                <Text style={styles.locked}>Premium insight</Text>
              )}
            </View>
          ))
        )}

        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>History not available</Text>
          <Text style={styles.emptyText}>
            Learning history and streak data are stored by the backend but there is no existing mobile-readable API for this information.
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.lg, padding: hollaSpacing.xl },
  eyebrow: { color: hollaColors.primary, fontFamily: 'monospace', fontSize: 11 },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 32, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted, lineHeight: 22 },
  statsRow: { flexDirection: 'row', gap: hollaSpacing.md },
  statCard: { flex: 1, gap: hollaSpacing.xs, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  statCardWide: { gap: hollaSpacing.xs, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  statValue: { color: hollaColors.text, fontSize: 28, fontWeight: '700' },
  statLabel: { color: hollaColors.textMuted },
  sectionTitle: { color: hollaColors.text, fontFamily: 'serif', fontSize: 24, fontWeight: '700', marginTop: hollaSpacing.md },
  insightCard: { gap: hollaSpacing.xs, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  category: { color: hollaColors.primary, fontFamily: 'monospace', fontSize: 10 },
  insightTitle: { color: hollaColors.text, fontSize: 18, fontWeight: '700' },
  insightBody: { color: hollaColors.textMuted, lineHeight: 20 },
  locked: { color: hollaColors.textMuted, fontWeight: '700' },
  emptyCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surfaceMuted, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  emptyTitle: { color: hollaColors.text, fontWeight: '700' },
  emptyText: { color: hollaColors.textMuted, lineHeight: 20 },
});

