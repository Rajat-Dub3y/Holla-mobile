import { useState } from 'react';
import { Link } from 'expo-router';
import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { auth } from '@/config/firebase';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    if (!email.trim() || password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (signInError) {
      const code = (signInError as { code?: string }).code;
      setError(
        code === 'auth/invalid-credential'
          ? 'Email or password is incorrect.'
          : code === 'auth/user-disabled'
            ? 'This account has been disabled.'
            : code === 'auth/too-many-requests'
              ? 'Too many attempts. Try again later.'
              : 'Sign in failed. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetPassword = async () => {
    if (!email.trim()) {
      setError('Enter your email first to reset your password.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setError('Password reset email sent.');
    } catch {
      setError('Could not send password reset email.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <TextInput
        accessibilityLabel="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        onChangeText={setEmail}
        placeholder="Email"
        style={styles.input}
        value={email}
      />
      <TextInput
        accessibilityLabel="Password"
        onChangeText={setPassword}
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable disabled={submitting} onPress={submit} style={styles.button}>
        {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign in</Text>}
      </Pressable>
      <Pressable onPress={() => void resetPassword()}>
        <Text style={styles.link}>Reset password</Text>
      </Pressable>
      <Link href="/(auth)/register" style={styles.link}>Create an account</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 14, backgroundColor: '#faf7f2' },
  title: { fontSize: 32, fontWeight: '700', marginBottom: 12, color: '#1a1a1a' },
  input: { borderWidth: 1, borderColor: '#c8b99a', borderRadius: 12, padding: 14, backgroundColor: '#fff' },
  button: { minHeight: 52, borderRadius: 14, backgroundColor: '#e8623a', alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  error: { color: '#ba1a1a' },
  link: { textAlign: 'center', color: '#3d6b4f', marginTop: 8 },
});

