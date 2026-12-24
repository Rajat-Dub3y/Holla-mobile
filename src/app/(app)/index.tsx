import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { useAuth } from '@/providers/auth-provider';
import { getMe } from '@/services/profile-service';
import { getThreads } from '@/services/threads-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function HomeScreen() {
  const { user } = useAuth();
  const meQuery = useQuery({ queryKey: ['me'], queryFn: getMe });
  const threadsQuery = useQuery({ queryKey: ['threads'], queryFn: getThreads });

  if (meQuery.isLoading || threadsQuery.isLoading) {
    return <Screen><LoadingState label="Loading your Holla" /></Screen>;
  }
  if (meQuery.isError) {
    return (
      <Screen>
        <ErrorState message={meQuery.error.message} onRetry={() => void meQuery.refetch()} />
      </Screen>
    );
  }

  const greetingName =
    user?.displayName?.split(' ')[0] ??
    user?.email?.split('@')[0] ??
    'there';
  const isFree = meQuery.data?.user.subscriptionTier === 'free';
  const credits = meQuery.data?.creditBalance?.analyzeCreditsRemaining;
  const recentThreads = threadsQuery.data?.threads.slice(0, 3) ?? [];

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>HOLLA · YOUR DATING EDGE</Text>
        <Text style={styles.title}>Hi, {greetingName}</Text>
        {isFree && credits != null ? (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>ANALYSES TODAY</Text>
            <Text style={styles.creditCount}>{credits}</Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(app)/chats')}
          style={({ pressed }) => [styles.primary, pressed && styles.pressed]}
        >
          <Text style={styles.primaryLabel}>Analyze a reply</Text>
          <Text style={styles.primaryHint}>Open conversations or start a new one</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent conversations</Text>
          <Pressable onPress={() => router.push('/(app)/chats')}>
            <Text style={styles.link}>View all</Text>
          </Pressable>
        </View>

        {threadsQuery.isError ? (
          <ErrorState
            message={threadsQuery.error.message}
            onRetry={() => void threadsQuery.refetch()}
          />
        ) : recentThreads.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.emptyTitle}>Start your first conversation</Text>
            <Text style={styles.cardHint}>Add a match to get tailored dating coach feedback.</Text>
          </View>
        ) : (
          recentThreads.map((thread) => (
            <View key={thread.id} style={styles.threadCard}>
              <Text style={styles.threadName}>{thread.matchLabel}</Text>
              <Text numberOfLines={2} style={styles.threadPreview}>
                {thread.preview || 'No messages yet'}
              </Text>
            </View>
          ))
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: hollaSpacing.lg,
    padding: hollaSpacing.xl,
  },
  eyebrow: {
    color: hollaColors.secondary,
    fontFamily: 'monospace',
    fontSize: 11,
  },
  title: {
    color: hollaColors.text,
    fontFamily: 'serif',
    fontSize: 34,
    fontWeight: '700',
  },
  card: {
    borderRadius: hollaRadius.lg,
    borderWidth: 1,
    borderColor: hollaColors.border,
    backgroundColor: hollaColors.surface,
    padding: hollaSpacing.lg,
  },
  cardLabel: {
    color: hollaColors.textMuted,
    fontFamily: 'monospace',
    fontSize: 11,
  },
  creditCount: {
    color: hollaColors.text,
    fontSize: 28,
    fontWeight: '700',
  },
  primary: {
    gap: hollaSpacing.xs,
    borderRadius: hollaRadius.lg,
    backgroundColor: hollaColors.primary,
    padding: hollaSpacing.xl,
  },
  pressed: { opacity: 0.85 },
  primaryLabel: {
    color: hollaColors.surface,
    fontSize: 20,
    fontWeight: '700',
  },
  primaryHint: {
    color: hollaColors.surface,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: hollaColors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  link: {
    color: hollaColors.secondary,
    fontWeight: '700',
  },
  threadCard: {
    borderRadius: hollaRadius.md,
    backgroundColor: hollaColors.surface,
    borderWidth: 1,
    borderColor: hollaColors.border,
    padding: hollaSpacing.lg,
  },
  threadName: {
    color: hollaColors.text,
    fontWeight: '700',
  },
  threadPreview: {
    color: hollaColors.textMuted,
    marginTop: hollaSpacing.xs,
  },
  emptyTitle: {
    color: hollaColors.text,
    fontWeight: '700',
  },
  cardHint: {
    color: hollaColors.textMuted,
    marginTop: hollaSpacing.xs,
  },
});

