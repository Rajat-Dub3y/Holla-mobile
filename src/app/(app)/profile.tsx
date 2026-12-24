import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { ActivityIndicator, Alert, AppState, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { useAuth } from '@/providers/auth-provider';
import { cancelSubscription, createCheckoutSession } from '@/services/billing-service';
import { getMe } from '@/services/profile-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function ProfileScreen() {
  const { signOut, user } = useAuth();
  const meQuery = useQuery({ queryKey: ['me'], queryFn: getMe });
  const { refetch: refetchMe } = meQuery;
  const [billingLoading, setBillingLoading] = useState(false);
  const [billingMessage, setBillingMessage] = useState<string | null>(null);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void refetchMe();
    });
    return () => subscription.remove();
  }, [refetchMe]);

  if (meQuery.isLoading) return <Screen><LoadingState label="Loading profile" /></Screen>;
  if (meQuery.isError) {
    return <Screen><ErrorState message={meQuery.error.message} onRetry={() => void meQuery.refetch()} /></Screen>;
  }

  const profile = meQuery.data;
  const initial = (user?.displayName?.[0] ?? user?.email?.[0] ?? 'R').toUpperCase();

  const openCheckout = async () => {
    setBillingLoading(true);
    setBillingMessage(null);
    try {
      const result = await createCheckoutSession();
      await Linking.openURL(result.checkoutUrl);
    } catch (error) {
      setBillingMessage(error instanceof Error ? error.message : 'Could not open plans');
    } finally {
      setBillingLoading(false);
    }
  };

  const cancel = async () => {
    setBillingLoading(true);
    setBillingMessage(null);
    try {
      const result = await cancelSubscription();
      setBillingMessage(`Cancellation scheduled. Access until ${new Date(result.accessUntil).toLocaleDateString()}.`);
    } catch (error) {
      setBillingMessage(error instanceof Error ? error.message : 'Could not cancel subscription');
    } finally {
      setBillingLoading(false);
    }
  };

  const confirmCancel = () => {
    Alert.alert(
      'Cancel subscription?',
      'The subscription will remain active until the end of the paid period.',
      [
        { text: 'Keep subscription', style: 'cancel' },
        { text: 'Cancel', style: 'destructive', onPress: () => void cancel() },
      ],
    );
  };

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <View style={styles.identity}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{initial}</Text></View>
          <View>
            <Text style={styles.name}>{user?.displayName ?? profile?.user.email ?? 'Holla member'}</Text>
            {profile?.persona?.personaId ? <Text style={styles.subtitle}>{profile.persona.personaId}</Text> : null}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.accountCard}>
          <View style={styles.row}><Text style={styles.rowLabel}>Plan</Text><Text style={styles.rowValue}>{profile?.user.subscriptionTier ?? 'free'}</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>Apps</Text><Text style={styles.rowValue}>{profile?.user.datingApps.join(', ') || 'Not set'}</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>Communication style</Text><Text style={styles.rowValue}>{profile?.persona?.communicationStyle || 'Not set'}</Text></View>
          <View style={styles.row}><Text style={styles.rowLabel}>Current focus</Text><Text style={styles.rowValue}>{profile?.persona?.focusArea || 'Not set'}</Text></View>
        </View>

        {profile?.user.subscriptionTier === 'free' ? (
          <View style={styles.upgradeCard}>
            <Text style={styles.upgradeTitle}>Unlock everything</Text>
            <Text style={styles.upgradeCopy}>Unlimited coaching and plan benefits are managed through the existing Holla web checkout.</Text>
            <Pressable disabled={billingLoading} onPress={() => void openCheckout()} style={styles.primaryButton}>
              {billingLoading ? <ActivityIndicator color={hollaColors.surface} /> : <Text style={styles.primaryText}>See plans</Text>}
            </Pressable>
            <Pressable onPress={() => router.push('/(app)/plans')} style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>View plans and credits</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <Pressable onPress={() => router.push('/(app)/plans')} style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>View plans and credits</Text>
            </Pressable>
            <Pressable disabled={billingLoading} onPress={confirmCancel} style={styles.secondaryButton}>
              <Text style={styles.secondaryText}>Cancel subscription at period end</Text>
            </Pressable>
          </>
        )}

        {billingMessage ? <Text style={styles.message}>{billingMessage}</Text> : null}

        <View style={styles.settingsCard}>
          <Text style={styles.settingsTitle}>Account settings</Text>
          <Text style={styles.settingsCopy}>Notifications and data privacy are not exposed by a mobile account settings API.</Text>
        </View>

        <Pressable onPress={() => void signOut()} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign out</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.lg, padding: hollaSpacing.xl },
  identity: { alignItems: 'center', flexDirection: 'row', gap: hollaSpacing.lg },
  avatar: { alignItems: 'center', justifyContent: 'center', width: 64, height: 64, borderRadius: 32, borderWidth: 1, borderColor: hollaColors.border },
  avatarText: { color: hollaColors.text, fontFamily: 'serif', fontSize: 28 },
  name: { color: hollaColors.text, fontFamily: 'serif', fontSize: 26, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted },
  sectionTitle: { color: hollaColors.text, fontFamily: 'serif', fontSize: 24, fontWeight: '700', marginTop: hollaSpacing.sm },
  accountCard: { borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, overflow: 'hidden' },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: hollaSpacing.lg, borderBottomWidth: 1, borderBottomColor: hollaColors.border, padding: hollaSpacing.lg },
  rowLabel: { color: hollaColors.textMuted },
  rowValue: { flex: 1, color: hollaColors.text, fontWeight: '700', textAlign: 'right' },
  upgradeCard: { gap: hollaSpacing.md, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.xl },
  upgradeTitle: { color: hollaColors.text, fontFamily: 'serif', fontSize: 22, fontWeight: '700' },
  upgradeCopy: { color: hollaColors.textMuted, lineHeight: 20 },
  primaryButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  primaryText: { color: hollaColors.surface, fontWeight: '700' },
  secondaryButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, borderWidth: 1, borderColor: hollaColors.border },
  secondaryText: { color: hollaColors.text, fontWeight: '700' },
  message: { color: hollaColors.textMuted },
  settingsCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  settingsTitle: { color: hollaColors.text, fontWeight: '700' },
  settingsCopy: { color: hollaColors.textMuted },
  signOutButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border },
  signOutText: { color: hollaColors.text, fontWeight: '700' },
});

