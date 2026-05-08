import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { router } from 'expo-router';
import { Colors, Spacing, Typography } from '../../constants/theme';

interface ScreenHeaderProps {
  title?: string;
  showBack?: boolean;
  rightLabel?: string;
  rightIcon?: string;
  onRightPress?: () => void;
  style?: ViewStyle;
  subtitle?: string;
}

export function ScreenHeader({
  title,
  showBack = false,
  rightLabel,
  rightIcon,
  onRightPress,
  style,
  subtitle,
}: ScreenHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.side}>
        {showBack && (
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.center}>
        {title && (
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        )}
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>

      <View style={[styles.side, styles.sideRight]}>
        {(rightLabel || rightIcon) && onRightPress && (
          <TouchableOpacity
            onPress={onRightPress}
            style={styles.rightButton}
            activeOpacity={0.7}
          >
            {rightIcon && (
              <Text style={styles.rightIcon}>{rightIcon}</Text>
            )}
            {rightLabel && (
              <Text style={styles.rightLabel}>{rightLabel}</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.background,
    minHeight: 56,
  },
  side: {
    width: 60,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  sideRight: {
    alignItems: 'flex-end',
  },
  center: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  backButton: {
    padding: Spacing.xs,
  },
  backIcon: {
    fontSize: 22,
    color: Colors.textPrimary,
  },
  rightButton: {
    padding: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rightIcon: {
    fontSize: 20,
    color: Colors.textSecondary,
  },
  rightLabel: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
});