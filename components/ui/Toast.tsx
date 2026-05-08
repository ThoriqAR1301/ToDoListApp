import React, { useEffect, useRef } from 'react';
import { Animated, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';

type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onHide?: () => void;
  style?: ViewStyle;
}

const TYPE_STYLES: Record<ToastType, { bg: string; text: string }> = {
  success: { bg: Colors.successLight, text: Colors.success },
  error:   { bg: Colors.dangerLight,  text: Colors.danger },
  info:    { bg: Colors.primaryLight, text: Colors.primary },
};

export function Toast({
  visible,
  message,
  type = 'info',
  duration = 3000,
  onHide,
  style,
}: ToastProps) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.delay(duration),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => onHide?.());
    }
  }, [visible]);

  if (!visible) return null;

  const typeStyle = TYPE_STYLES[type];

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: typeStyle.bg, opacity },
        style,
      ]}
    >
      <Text style={[styles.message, { color: typeStyle.text }]}>
        {message}
      </Text>
      <TouchableOpacity onPress={onHide} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Text style={[styles.close, { color: typeStyle.text }]}>✕</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  message: {
    ...Typography.body,
    fontWeight: '500',
    flex: 1,
  },
  close: {
    fontSize: 14,
    marginLeft: Spacing.sm,
  },
});