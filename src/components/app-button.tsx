import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { hollaColors, hollaRadius } from '@/theme/tokens';

export function AppButton({
  label,
  onPress,
  loading = false,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        (disabled || loading) && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={hollaColors.surface} />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: hollaRadius.md,
    backgroundColor: hollaColors.primary,
  },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.85 },
  label: { color: hollaColors.surface, fontSize: 16, fontWeight: '700' },
});

