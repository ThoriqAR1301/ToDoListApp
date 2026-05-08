import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Subtask } from '../../types';
import { Colors, Radius, Spacing, Typography } from '../../constants/theme';

interface SubtaskItemProps {
  subtask: Subtask;
  onToggle: () => void;
}

export function SubtaskItem({ subtask, onToggle }: SubtaskItemProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={[styles.checkbox, subtask.completed && styles.checkboxDone]}>
        {subtask.completed && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </View>

      <Text
        style={[styles.title, subtask.completed && styles.titleDone]}
        numberOfLines={2}
      >
        {subtask.title}
      </Text>

      {subtask.hasAttachment && (
        <Text style={styles.attachment}>📎</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxDone: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    fontSize: 11,
    color: Colors.textOnPrimary,
    fontWeight: '700',
  },
  title: {
    ...Typography.body,
    color: Colors.textPrimary,
    flex: 1,
  },
  titleDone: {
    color: Colors.textTertiary,
    textDecorationLine: 'line-through',
  },
  attachment: {
    fontSize: 16,
  },
});