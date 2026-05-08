import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useColors } from '../../context/ThemeContext';
import { Radius, Typography } from '../../constants/theme';

type BadgeVariant = 'high' | 'deep' | 'steady' | 'low' | 'success' | 'default';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export function Badge({ label, variant = 'default', style }: BadgeProps) {
  const colors = useColors();

  const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string }> = {
    high:    { bg: colors.highPriorityBg, text: colors.highPriority },
    deep:    { bg: colors.deepWorkBg,     text: colors.deepWork },
    steady:  { bg: colors.primaryLight,   text: colors.primary },
    low:     { bg: colors.borderLight,    text: colors.textSecondary },
    success: { bg: colors.successLight,   text: colors.success },
    default: { bg: colors.borderLight,    text: colors.textSecondary },
  };

  const variantStyle = VARIANT_STYLES[variant];

  return (
    <View style={[
      styles.badge,
      { backgroundColor: variantStyle.bg },
      style,
    ]}>
      <Text style={[styles.label, { color: variantStyle.text }]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  label: { ...Typography.label },
});