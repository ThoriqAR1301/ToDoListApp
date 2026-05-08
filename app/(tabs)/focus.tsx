import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { EmptyState } from '../../components';

export default function FocusScreen() {
  const styles = useThemedStyles((c, sp) => ({
    safe: { flex: 1, backgroundColor: c.background },
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <EmptyState
        icon="◎"
        title="Focus Mode"
        description="Fitur Focus Mode Akan Segera Hadir"
      />
    </SafeAreaView>
  );
}