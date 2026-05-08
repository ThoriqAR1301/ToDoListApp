import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Task } from '../../types';
import { Badge } from '../ui/Badge';
import { useColors } from '../../context/ThemeContext';
import { Radius, Spacing, Typography } from '../../constants/theme';
import { useTaskStore } from '../../store/taskStore';

interface TaskCardProps {
  task: Task;
  showCategory?: boolean;
}

export function TaskCard({ task, showCategory = true }: TaskCardProps) {
  const colors = useColors();
  const toggleTask = useTaskStore((s) => s.toggleTask);

  const styles = makeStyles(colors);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/(tabs)/tasks/${task.id}`)}
      activeOpacity={0.7}
    >
      {task.tags && task.tags.length > 0 && (
        <View style={styles.badges}>
          {task.tags.map((tag) => (
            <Badge
              key={tag}
              label={tag}
              variant={
                tag.includes('HIGH') ? 'high' :
                tag.includes('DEEP') ? 'deep' : 'default'
              }
            />
          ))}
        </View>
      )}

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.checkbox, task.completed && styles.checkboxDone]}
          onPress={() => toggleTask(task.id)}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          {task.completed && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </TouchableOpacity>

        <View style={styles.info}>
          <Text
            style={[styles.title, task.completed && styles.titleDone]}
            numberOfLines={2}
          >
            {task.title}
          </Text>
          <View style={styles.meta}>
            {task.time && (
              <Text style={styles.metaText}>🕐 {task.time}</Text>
            )}
            {showCategory && task.category && (
              <Text style={styles.metaText}>◻ {task.category}</Text>
            )}
            {task.subtasks.length > 0 && (
              <Text style={styles.metaText}>
                ◉ {task.subtasks.filter((s) => s.completed).length}/
                {task.subtasks.length}
              </Text>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const makeStyles = (colors: ReturnType<typeof useColors>) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: Radius.lg,
      padding: Spacing.md,
      marginBottom: Spacing.sm,
    },
    badges: {
      flexDirection: 'row',
      gap: Spacing.xs,
      marginBottom: Spacing.sm,
      flexWrap: 'wrap',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.sm,
    },
    checkbox: {
      width: 24, height: 24, borderRadius: 12,
      borderWidth: 1.5, borderColor: colors.border,
      alignItems: 'center', justifyContent: 'center',
    },
    checkboxDone: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    checkmark: {
      fontSize: 12, color: colors.textOnPrimary, fontWeight: '700',
    },
    info: { flex: 1 },
    title: {
      ...Typography.body,
      color: colors.textPrimary,
      fontWeight: '500',
    },
    titleDone: {
      color: colors.textTertiary,
      textDecorationLine: 'line-through',
    },
    meta: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginTop: 4,
      flexWrap: 'wrap',
    },
    metaText: {
      ...Typography.bodySmall,
      color: colors.textTertiary,
    },
  });