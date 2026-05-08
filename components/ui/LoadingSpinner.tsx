import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Typography } from '../../constants/theme';

interface LoadingSpinnerProps {
  message?: string;
  style?: ViewStyle;
  size?: 'small' | 'large';
}

export function LoadingSpinner({
  message,
  style,
  size = 'large',
}: LoadingSpinnerProps) {
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator size={size} color={Colors.primary} />
      {message && (
        <Text style={styles.message}>{message}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  message: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
});