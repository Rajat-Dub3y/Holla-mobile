import { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { hollaColors } from '@/theme/tokens';

type ScreenProps = PropsWithChildren<{
  scrollable?: boolean;
  style?: ViewStyle;
}>;

export function Screen({ children, scrollable, style }: ScreenProps) {
  const content = (
    <SafeAreaView style={[styles.safeArea, style]} edges={['top', 'left', 'right']}>
      {children}
    </SafeAreaView>
  );

  if (!scrollable) return content;
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      style={styles.scroll}
    >
      {content}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: hollaColors.background,
  },
  scroll: {
    flex: 1,
    backgroundColor: hollaColors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

