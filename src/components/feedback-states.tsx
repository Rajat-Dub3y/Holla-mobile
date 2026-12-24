import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export function LoadingState({ label = 'Loading' }: { label?: string }) {
  return (
    <View style={styles.centered} accessibilityRole="progressbar">
      <ActivityIndicator color={hollaColors.primary} />
      <Text style={styles.message}>{label}</Text>
    </View>
  );
}

export function EmptyState({
  title,
  message,
  actionLabel,
  onAction,
}: {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.centered}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <Pressable onPress={onAction} style={styles.button}>
          <Text style={styles.buttonText}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <View style={styles.centered} accessibilityRole="alert">
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <Pressable onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: hollaSpacing.md,
    padding: hollaSpacing.xl,
  },
  title: {
    color: hollaColors.text,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: hollaColors.textMuted,
    textAlign: 'center',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: hollaSpacing.xl,
    justifyContent: 'center',
    borderRadius: hollaRadius.md,
    backgroundColor: hollaColors.primary,
  },
  buttonText: {
    color: hollaColors.surface,
    fontWeight: '700',
  },
});

