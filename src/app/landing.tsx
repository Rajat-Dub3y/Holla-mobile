import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function LandingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Holla ✦</Text>
      <View style={styles.copy}>
        <Text style={styles.title}>Dating confidence, one conversation at a time.</Text>
        <Text style={styles.subtitle}>Real coaching for real conversations.</Text>
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(auth)/sign-in')}
          style={styles.primary}
        >
          <Text style={styles.primaryText}>Get Started</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(auth)/sign-in')}
          style={styles.secondary}
        >
          <Text style={styles.secondaryText}>Sign In</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: hollaColors.background,
    paddingHorizontal: hollaSpacing.xl,
    paddingVertical: 64,
  },
  brand: {
    color: hollaColors.text,
    fontFamily: 'serif',
    fontSize: 26,
    fontWeight: '700',
  },
  copy: { gap: hollaSpacing.lg },
  title: {
    color: hollaColors.text,
    fontFamily: 'serif',
    fontSize: 42,
    fontWeight: '700',
  },
  subtitle: { color: hollaColors.textMuted, fontSize: 18 },
  actions: { gap: hollaSpacing.md },
  primary: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: hollaRadius.md,
    backgroundColor: hollaColors.primary,
  },
  primaryText: { color: hollaColors.surface, fontSize: 16, fontWeight: '700' },
  secondary: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: hollaRadius.md,
    borderWidth: 1,
    borderColor: hollaColors.border,
  },
  secondaryText: { color: hollaColors.text, fontSize: 16, fontWeight: '700' },
});

