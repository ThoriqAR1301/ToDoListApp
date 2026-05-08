import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format } from 'date-fns';
import { useColors } from '../../context/ThemeContext';
import { useThemedStyles } from '../../hooks/useThemedStyles';
import { useTaskStore } from '../../store/taskStore';
import { useUserStore } from '../../store/userStore';
import { Avatar, Badge, ScreenState } from '../../components';
import { Radius, Spacing, Typography } from '../../constants/theme';

export default function ArchiveScreen() {
  const colors = useColors();
  const { getCompletedTasks, isLoading, error } = useTaskStore();
  const { profile } = useUserStore();
  const completedTasks = getCompletedTasks();

  const grouped = completedTasks.reduce<Record<string, typeof completedTasks>>(
    (acc, task) => {
      const key = task.date;
      if (!acc[key]) acc[key] = [];
      acc[key].push(task);
      return acc;
    },
    {}
  );

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const yesterdayStr = format(new Date(Date.now() - 86400000), 'yyyy-MM-dd');

  const getGroupLabel = (dateStr: string) => {
    if (dateStr === todayStr)     return 'Today';
    if (dateStr === yesterdayStr) return 'Yesterday';
    return format(new Date(dateStr), 'EEE, MMM d');
  };

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    appBar: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      paddingHorizontal: sp.md, paddingVertical: sp.sm,
    },
    appBarTitle: { ...ty.h3, color: c.textPrimary },
    settingIcon: { fontSize: 22, color: c.textSecondary },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    pageTag: { ...ty.label, color: c.primary, marginTop: sp.lg },
    pageTitle: { ...ty.h1, color: c.textPrimary, marginBottom: 4 },
    totalText: { ...ty.body, color: c.textTertiary, marginBottom: sp.lg, textAlign: 'right' as const },
    groupHeader: {
      flexDirection: 'row' as const,
      justifyContent: 'space-between' as const,
      alignItems: 'center' as const,
      marginTop: sp.lg, marginBottom: sp.sm,
    },
    groupLabel: { ...ty.h3, color: c.textPrimary },
    groupDate: { ...ty.bodySmall, color: c.textTertiary },
    taskItem: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      backgroundColor: c.surface, borderRadius: r.lg,
      padding: sp.md, marginBottom: sp.sm, gap: sp.sm,
    },
    checkCircle: {
      width: 28, height: 28, borderRadius: 14,
      backgroundColor: c.primary,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    checkIcon: { fontSize: 14, color: c.textOnPrimary },
    taskInfo: { flex: 1 },
    taskTitle: { ...ty.body, color: c.textTertiary, textDecorationLine: 'line-through' as const },
    taskMeta: { ...ty.label, color: c.textTertiary, marginTop: 2 },
    effCard: {
      backgroundColor: c.primary, borderRadius: r.xl,
      padding: sp.lg, marginTop: sp.xl, marginBottom: sp.xl,
    },
    effTag: { ...ty.label, color: 'rgba(255,255,255,0.7)', marginBottom: sp.sm },
    effTitle: { ...ty.h2, color: c.textOnPrimary, marginBottom: sp.lg, lineHeight: 32 },
    effRow: { flexDirection: 'row' as const, gap: sp.sm },
    effBox: {
      flex: 1, backgroundColor: 'rgba(255,255,255,0.15)',
      borderRadius: r.lg, padding: sp.md,
    },
    effBoxLabel: { ...ty.label, color: 'rgba(255,255,255,0.7)', marginBottom: 4 },
    effBoxValue: { ...ty.h2, color: c.textOnPrimary },
    effBoxUnit: { ...ty.bodySmall, color: 'rgba(255,255,255,0.8)' },
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.appBar}>
        <Avatar name={profile.name} uri={profile.avatar} size="sm" />
        <Text style={styles.appBarTitle}>Kinetic Flow</Text>
        <Text style={styles.settingIcon}>⚙</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTag}>TASK HISTORY</Text>
        <Text style={styles.pageTitle}>Completed</Text>
        <Text style={styles.totalText}>{completedTasks.length} Tasks Finished</Text>

        <ScreenState
          isLoading={isLoading}
          error={error}
          isEmpty={completedTasks.length === 0}
          emptyIcon="🏆"
          emptyTitle="Belum Ada Tugas Selesai"
          emptyDescription="Selesaikan Tugas Pertamamu Hari Ini!"
        >
          {Object.entries(grouped)
            .sort(([a], [b]) => b.localeCompare(a))
            .map(([dateStr, tasks]) => (
              <View key={dateStr}>
                <View style={styles.groupHeader}>
                  <Text style={styles.groupLabel}>{getGroupLabel(dateStr)}</Text>
                  <Text style={styles.groupDate}>
                    {format(new Date(dateStr), 'MMM d, yyyy')}
                  </Text>
                </View>
                {tasks.map((task) => (
                  <View key={task.id} style={styles.taskItem}>
                    <View style={styles.checkCircle}>
                      <Text style={styles.checkIcon}>✓</Text>
                    </View>
                    <View style={styles.taskInfo}>
                      <Text style={styles.taskTitle} numberOfLines={1}>
                        {task.title}
                      </Text>
                      <Text style={styles.taskMeta}>
                        {task.category ?? task.tags?.[0] ?? 'TASK'}
                        {task.duration ? ` • ${task.duration}` : ''}
                      </Text>
                    </View>
                    {task.priority === 'high' && (
                      <Badge label="HIGH PRIORITY" variant="high" />
                    )}
                  </View>
                ))}
              </View>
            ))}
        </ScreenState>

        <View style={styles.effCard}>
          <Text style={styles.effTag}>EFFICIENCY REPORT</Text>
          <Text style={styles.effTitle}>
            You're 15% More{'\n'}Productive Than{'\n'}Last Week
          </Text>
          <View style={styles.effRow}>
            <View style={styles.effBox}>
              <Text style={styles.effBoxLabel}>STREAK</Text>
              <Text style={styles.effBoxValue}>12</Text>
              <Text style={styles.effBoxUnit}>Days</Text>
            </View>
            <View style={styles.effBox}>
              <Text style={styles.effBoxLabel}>VELOCITY</Text>
              <Text style={styles.effBoxValue}>4.2</Text>
              <Text style={styles.effBoxUnit}>Tasks/Day</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}