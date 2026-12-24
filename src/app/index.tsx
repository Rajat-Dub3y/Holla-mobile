import { Redirect } from 'expo-router';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import { useAuth } from '@/providers/auth-provider';

export default function IndexScreen() {
  const { isInitializing, user, needsOnboarding, profileError, refreshProfile, signOut } = useAuth();

  if (isInitializing) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!user) return <Redirect href="/(auth)/sign-in" />;
  if (profileError) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 }}>
        <Text>{profileError}</Text>
        <Pressable onPress={() => void refreshProfile().catch(() => undefined)} style={{ padding: 14, borderRadius: 12, backgroundColor: '#e8623a' }}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Retry account initialization</Text>
        </Pressable>
        <Pressable onPress={() => void signOut()} style={{ padding: 14 }}>
          <Text style={{ color: '#1a1a1a', fontWeight: '700' }}>Sign out</Text>
        </Pressable>
      </View>
    );
  }
  if (needsOnboarding === null) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }
  if (needsOnboarding) return <Redirect href="/(onboarding)" />;
  return <Redirect href="/(app)" />;
}
