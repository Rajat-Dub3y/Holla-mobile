import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/screen';
import { analyzeScreenshot } from '@/services/threads-service';
import { hollaColors, hollaRadius, hollaSpacing } from '@/theme/tokens';

export default function ImportScreen() {
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const queryClient = useQueryClient();
  const [asset, setAsset] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  const [processingError, setProcessingError] = useState<string | null>(null);

  const pickImage = async () => {
    setPermissionError(null);
    setProcessingError(null);
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setPermissionError('Photo access is required to select a screenshot.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 1,
      base64: false,
    });
    if (result.canceled) return;
    try {
      const manipulated = await manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 1600 } }],
        { base64: true, compress: 0.72, format: SaveFormat.JPEG },
      );
      if (!manipulated.base64 || manipulated.base64.length > 4_000_000) {
        setProcessingError('The screenshot is too large. Choose a smaller or cropped image.');
        return;
      }
      setAsset({
        ...result.assets[0],
        uri: manipulated.uri,
        base64: manipulated.base64,
        mimeType: 'image/jpeg',
      });
    } catch {
      setProcessingError('Could not resize and prepare the screenshot.');
    }
  };

  const mutation = useMutation({
    mutationFn: () => {
      if (!asset?.base64) throw new Error('Selected image could not be read');
      return analyzeScreenshot(threadId, asset.base64, asset.mimeType ?? 'image/jpeg');
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['thread', threadId] }),
        queryClient.invalidateQueries({ queryKey: ['threads'] }),
        queryClient.invalidateQueries({ queryKey: ['me'] }),
      ]);
      router.back();
    },
  });

  return (
    <Screen scrollable>
      <View style={styles.content}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>← Back</Text></Pressable>
        <Text style={styles.title}>Share the conversation</Text>
        <Text style={styles.subtitle}>
          Select a screenshot for this conversation. The backend analyzes the image directly; it does not provide an extracted-text preview in this API.
        </Text>
        {asset ? (
          <Image source={{ uri: asset.uri }} style={styles.preview} contentFit="contain" />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No screenshot selected</Text>
          </View>
        )}
        <Pressable onPress={() => void pickImage()} style={styles.secondary}>
          <Text style={styles.secondaryText}>{asset ? 'Choose another' : 'Choose from photos'}</Text>
        </Pressable>
        {permissionError ? <Text style={styles.error}>{permissionError}</Text> : null}
        {processingError ? <Text style={styles.error}>{processingError}</Text> : null}
        {mutation.isError ? (
          <Text style={styles.error}>{mutation.error instanceof Error ? mutation.error.message : 'Could not analyze screenshot'}</Text>
        ) : null}
        <Pressable
          disabled={!asset?.base64 || mutation.isPending}
          onPress={() => mutation.mutate()}
          style={[styles.primary, (!asset?.base64 || mutation.isPending) && styles.disabled]}
        >
          {mutation.isPending ? <ActivityIndicator color={hollaColors.surface} /> : <Text style={styles.primaryText}>Analyze screenshot</Text>}
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: hollaSpacing.lg, padding: hollaSpacing.xl },
  back: { color: hollaColors.secondary, fontWeight: '700' },
  title: { color: hollaColors.text, fontFamily: 'serif', fontSize: 30, fontWeight: '700' },
  subtitle: { color: hollaColors.textMuted, lineHeight: 20 },
  preview: { width: '100%', height: 360, borderRadius: hollaRadius.lg, backgroundColor: hollaColors.surfaceMuted },
  placeholder: { height: 360, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: hollaColors.border, borderRadius: hollaRadius.lg },
  placeholderText: { color: hollaColors.textMuted },
  secondary: { minHeight: 48, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: hollaColors.border, borderRadius: hollaRadius.md },
  secondaryText: { color: hollaColors.text, fontWeight: '700' },
  primary: { minHeight: 52, alignItems: 'center', justifyContent: 'center', borderRadius: hollaRadius.md, backgroundColor: hollaColors.primary },
  primaryText: { color: hollaColors.surface, fontWeight: '700' },
  disabled: { opacity: 0.45 },
  error: { color: hollaColors.danger },
});

