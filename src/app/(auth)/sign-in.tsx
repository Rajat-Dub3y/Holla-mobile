import { useState } from 'react';
import { router } from 'expo-router';
import { GoogleAuthProvider, OAuthProvider, signInWithCredential } from 'firebase/auth';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  GoogleOneTapSignIn,
  isCancelledResponse,
  isNoSavedCredentialFoundResponse,
  isSuccessResponse,
} from 'react-native-nitro-google-signin';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Crypto from 'expo-crypto';

import { auth } from '@/config/firebase';

export default function SocialAuthScreen() {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<string | null>(null);

  const googleSignIn = async () => {
    setError(null);
    setSubmitting('google');
    try {
      GoogleOneTapSignIn.configure({
        webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ?? 'autoDetect',
        iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? undefined,
      });
      if (Platform.OS === 'android') {
        await GoogleOneTapSignIn.checkPlayServices();
      }
      let response = await GoogleOneTapSignIn.signIn();
      if (isNoSavedCredentialFoundResponse(response)) {
        response = await GoogleOneTapSignIn.createAccount();
      }
      if (isSuccessResponse(response)) {
        if (!response.data.idToken) throw new Error('Google did not return an identity token.');
        const credential = GoogleAuthProvider.credential(response.data.idToken);
        await signInWithCredential(auth, credential);
        router.replace('/');
        return;
      }
      if (isCancelledResponse(response)) {
        setError('Google sign-in was canceled.');
        return;
      }
      setError('Google sign-in could not be completed.');
    } catch (signInError) {
      setError(signInError instanceof Error ? signInError.message : 'Google sign-in failed.');
    } finally {
      setSubmitting(null);
    }
  };

  const appleSignIn = async () => {
    setError(null);
    if (Platform.OS !== 'ios') {
      setError('Apple sign-in is available on iOS devices.');
      return;
    }
    setSubmitting('apple');
    try {
      const nonce = Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
      const hashedNonce = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, nonce);
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
        nonce: hashedNonce,
      });
      if (!credential.identityToken) throw new Error('Apple did not return an identity token.');
      const providerCredential = new OAuthProvider('apple.com').credential({
        idToken: credential.identityToken,
        rawNonce: nonce,
      });
      await signInWithCredential(auth, providerCredential);
      router.replace('/');
    } catch (signInError) {
      const code = (signInError as { code?: string }).code;
      if (code === 'ERR_REQUEST_CANCELED') setError('Apple sign-in was canceled.');
      else setError(signInError instanceof Error ? signInError.message : 'Apple sign-in failed.');
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}><Text style={styles.back}>← Back</Text></Pressable>
      <Text style={styles.title}>Sign in to Holla</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable disabled={submitting !== null} onPress={() => void googleSignIn()} style={styles.google}>
        {submitting === 'google' ? <ActivityIndicator /> : <Text style={styles.googleText}>Continue with Google</Text>}
      </Pressable>
      <Pressable disabled={submitting !== null} onPress={() => void appleSignIn()} style={styles.apple}>
        {submitting === 'apple' ? <ActivityIndicator color="#fff" /> : <Text style={styles.appleText}>Continue with Apple</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 14, backgroundColor: '#faf7f2', padding: 24 },
  back: { position: 'absolute', top: -220, color: '#3d6b4f', fontWeight: '700' },
  title: { color: '#1a1a1a', fontFamily: 'serif', fontSize: 32, fontWeight: '700', marginBottom: 12 },
  error: { color: '#ba1a1a' },
  google: { minHeight: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 14, borderWidth: 1, borderColor: '#c8b99a', backgroundColor: '#fff' },
  googleText: { color: '#1a1a1a', fontWeight: '700' },
  apple: { minHeight: 52, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#1a1a1a' },
  appleText: { color: '#fff', fontWeight: '700' },
});

