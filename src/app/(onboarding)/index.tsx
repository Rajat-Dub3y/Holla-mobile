import { useState } from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAuth } from '@/providers/auth-provider';
import { apiRequest } from '@/services/api-client';

const apps = ['Tinder', 'Hinge', 'Bumble', 'Other'];
const vibes = [
  ['Intellectual', 'intellectual'],
  ['Athletic', 'athlete'],
  ['Social', 'social'],
  ['Introvert', 'introvert'],
  ['Entrepreneur', 'entrepreneur'],
] as const;
const commStyles = [
  ['Direct and confident', 'direct'],
  ['Thoughtful but I overthink', 'thoughtful'],
  ['Playful and casual', 'playful'],
  ['Quiet until I warm up', 'quiet'],
] as const;
const focusAreas = [
  ['Starting conversations', 'openers'],
  ['Keeping them going', 'keeping'],
  ['Moving to a date', 'dates'],
  ['Not knowing what to say', 'confidence'],
] as const;

export default function OnboardingScreen() {
  const { refreshProfile } = useAuth();
  const [step, setStep] = useState(0);
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [commStyle, setCommStyle] = useState('');
  const [focus, setFocus] = useState('');
  const [routing, setRouting] = useState<'practice' | 'match'>('match');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = (value: string, selected: string[], setSelected: (values: string[]) => void) => {
    setSelected(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  };

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await apiRequest('/api/onboarding', {
        authenticated: true,
        method: 'POST',
        body: JSON.stringify({
          apps: selectedApps.map((app) => app.toLowerCase()),
          vibes: selectedVibes.map(
            (label) => vibes.find(([vibeLabel]) => vibeLabel === label)?.[1] ?? label.toLowerCase(),
          ),
          commStyle,
          focus,
          routing,
        }),
      });
      await refreshProfile();
      router.replace(routing === 'practice' ? '/(app)/explore' : '/(app)');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Could not save onboarding');
    } finally {
      setSubmitting(false);
    }
  };

  const canContinue =
    step === 0 ? selectedApps.length > 0 :
    step === 1 ? selectedVibes.length > 0 :
    step === 2 ? commStyle.length > 0 :
    step === 3 ? focus.length > 0 :
    true;

  const questions = [
    { title: 'Which apps do you use?', options: apps, selected: selectedApps, setSelected: setSelectedApps, multiple: true },
    { title: 'Which vibes fit you?', options: vibes.map(([label]) => label), selected: selectedVibes, setSelected: setSelectedVibes, multiple: true },
    { title: 'How do you communicate?', options: commStyles.map(([label]) => label), selected: commStyle ? [commStyles.find(([, id]) => id === commStyle)?.[0] ?? ''] : [], setSelected: (values: string[]) => setCommStyle(commStyles.find(([label]) => label === values[0])?.[1] ?? ''), multiple: false },
    { title: 'What do you want to improve?', options: focusAreas.map(([label]) => label), selected: focus ? [focusAreas.find(([, id]) => id === focus)?.[0] ?? ''] : [], setSelected: (values: string[]) => setFocus(focusAreas.find(([label]) => label === values[0])?.[1] ?? ''), multiple: false },
  ];

  if (step === 4) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>What should Holla help with first?</Text>
        {(['match', 'practice'] as const).map((option) => (
          <Pressable key={option} onPress={() => setRouting(option)} style={[styles.option, routing === option && styles.selected]}>
            <Text style={styles.optionText}>{option === 'match' ? 'Improve my matches' : 'Practice conversations'}</Text>
          </Pressable>
        ))}
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <Pressable disabled={submitting} onPress={submit} style={styles.primary}>
          {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>Complete setup</Text>}
        </Pressable>
      </View>
    );
  }

  const question = questions[step];
  return (
    <View style={styles.container}>
      <Text style={styles.progress}>Step {step + 1} of 5</Text>
      <Text style={styles.title}>{question.title}</Text>
      {question.options.map((option) => {
        const selected = question.selected.includes(option);
        return (
          <Pressable
            key={option}
            onPress={() => {
              if (question.multiple) toggle(option, question.selected, question.setSelected);
              else question.setSelected([option]);
            }}
            style={[styles.option, selected && styles.selected]}
          >
            <Text style={styles.optionText}>{option}</Text>
          </Pressable>
        );
      })}
      <Pressable disabled={!canContinue} onPress={() => setStep(step + 1)} style={[styles.primary, !canContinue && styles.disabled]}>
        <Text style={styles.primaryText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#faf7f2', justifyContent: 'center', padding: 24, gap: 12 },
  progress: { color: '#7a7060', marginBottom: 8 },
  title: { fontSize: 30, fontWeight: '700', color: '#1a1a1a', marginBottom: 12 },
  option: { borderWidth: 1, borderColor: '#c8b99a', borderRadius: 14, padding: 16, backgroundColor: '#fff' },
  selected: { borderColor: '#3d6b4f', backgroundColor: '#f5fff4' },
  optionText: { color: '#1a1a1a', fontWeight: '600' },
  primary: { marginTop: 12, minHeight: 52, borderRadius: 14, backgroundColor: '#e8623a', alignItems: 'center', justifyContent: 'center' },
  primaryText: { color: '#fff', fontWeight: '700' },
  disabled: { opacity: 0.45 },
  error: { color: '#ba1a1a' },
});

