import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { ActivityIndicator, Alert, AppState, Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { ErrorState, LoadingState } from '@/components/feedback-states';
import { Screen } from '@/components/screen';
import { cancelSubscription, createCheckoutSession } from '@/services/billing-service';
import { getMe } from '@/services/profile-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

const plans = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: ['5 analyze credits per day', 'Two active conversations', 'Community learning scenarios'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$10',
    period: 'per month',
    features: ['Unlimited coaching', 'Unlimited active conversations', 'Full growth insights', 'Learning scenarios'],
  },
] as const;

export default function PlansScreen() {
  const meQuery = useQuery({ queryKey: ['me'], queryFn: getMe });
  const { refetch: refetchMe } = meQuery;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void refetchMe();
    });
    return () => subscription.remove();
  }, [refetchMe]);

  if (meQuery.isLoading) return <Screen><LoadingState label="Loading plans" /></Screen>;
  if (meQuery.isError) return <Screen><ErrorState message={meQuery.error.message} onRetry={() => void meQuery.refetch()} /></Screen>;

  const tier = meQuery.data?.user.subscriptionTier ?? 'free';

  const checkout = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await createCheckoutSession();
      await Linking.openURL(result.checkoutUrl);
      setMessage('Checkout opened. Subscription status updates after the payment provider confirms it.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not open checkout');
    } finally {
      setBusy(false);
    }
  };

  const cancel = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await cancelSubscription();
      setMessage(`Cancellation scheduled. Access until ${new Date(result.accessUntil).toLocaleDateString()}.`);
      await meQuery.refetch();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not schedule cancellation');
    } finally {
      setBusy(false);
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
        <Pressable onPress={() => router.back()}><Text style={styles.back}>← Back</Text></Pressable>
        <Text style={styles.eyebrow}>PLAN</Text>
        <Text style={styles.title}>Plans</Text>
        <Text style={styles.subtitle}>Current subscription: {tier}</Text>
        <View style={styles.storeNotice}>
          <Text style={styles.storeTitle}>Mobile billing policy</Text>
          <Text style={styles.storeCopy}>
            Existing checkout is Stripe web checkout. Apple App Store and Google Play digital-subscription rules may require native in-app purchase flows for store-distributed apps. This screen does not claim store compliance.
          </Text>
        </View>

        {plans.map((plan) => (
          <View key={plan.id} style={[styles.planCard, plan.id === 'premium' && styles.featured]}>
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.price}>{plan.price}</Text>
            <Text style={styles.period}>{plan.period}</Text>
            {plan.features.map((feature) => <Text key={feature} style={styles.feature}>• {feature}</Text>)}
            {plan.id === 'premium' && tier === 'free' ? (
              <Pressable disabled={busy} onPress={() => void checkout()} style={styles.primary}>
                {busy ? <ActivityIndicator color={hollaColors.surface} /> : <Text style={styles.primaryText}>Continue to checkout</Text>}
              </Pressable>
            ) : null}
          </View>
        ))}

        {tier !== 'free' ? (
          <Pressable disabled={busy} onPress={confirmCancel} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel at period end</Text>
          </Pressable>
        ) : null}
        {message ? <Text style={styles.message}>{message}</Text> : null}

        <View style={styles.creditsCard}>
          <Text style={styles.creditsTitle}>Credits</Text>
          <Text style={styles.creditsCopy}>Analyze credits: thread incoming-message analysis.</Text>
          <Text style={styles.creditsCopy}>Learning credits: practice and Q&A. Quizzes are free.</Text>
          <Text style={styles.creditsCopy}>Available balances are authoritative from `/api/user/me` and are never recalculated locally.</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.lg, padding: hollaSpacing.xl },
  back: { color: hollaColors.secondary, fontWeight: '700' },
  eyebrow: { color: hollaColors.primary, fontFamily: 'monospace', fontSize: 11 },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 32, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted },
  storeNotice: { gap: hollaSpacing.sm, borderRadius: hollaRadius.md, backgroundColor: '#fff4d8', borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  storeTitle: { color: hollaColors.text, fontWeight: '700' },
  storeCopy: { color: hollaColors.textMuted, lineHeight: 20 },
  planCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surface, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.xl },
  featured: { borderColor: hollaColors.primary },
  planName: { color: hollaColors.text, fontFamily: 'serif', fontSize: 22, fontWeight: '700' },
  price: { color: hollaColors.text, fontSize: 28, fontWeight: '700' },
  period: { color: hollaColors.textMuted },
  feature: { color: hollaColors.textMuted },
  primary: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary, marginTop: hollaSpacing.sm },
  primaryText: { color: hollaColors.surface, fontWeight: '700' },
  cancelButton: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, borderWidth: 1, borderColor: hollaColors.border },
  cancelText: { color: hollaColors.text, fontWeight: '700' },
  message: { color: hollaColors.textMuted },
  creditsCard: { gap: hollaSpacing.sm, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surfaceMuted, borderWidth: 1, borderColor: hollaColors.border, padding: hollaSpacing.lg },
  creditsTitle: { color: hollaColors.text, fontWeight: '700' },
  creditsCopy: { color: hollaColors.textMuted },
});

