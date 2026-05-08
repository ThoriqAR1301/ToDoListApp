import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { format } from 'date-fns';
import { useColors } from '../../../context/ThemeContext';
import { useThemedStyles } from '../../../hooks/useThemedStyles';
import { useTaskStore } from '../../../store/taskStore';
import { useUserStore } from '../../../store/userStore';
import {
  TaskCard, Avatar, ScreenState,
} from '../../../components';
import { Spacing, Radius, Typography } from '../../../constants/theme';

export default function TasksScreen() {
  const colors = useColors();
  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    appBar: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      paddingHorizontal: sp.md,
      paddingVertical: sp.sm,
      backgroundColor: c.background,
    },
    appBarLeft: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: sp.sm },
    appBarTitle: { ...ty.h3, color: c.textPrimary },
    settingsIcon: { fontSize: 22, color: c.textSecondary },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    momentumWrap: { paddingVertical: sp.lg },
    mLabel: { ...ty.label, color: c.textTertiary, marginBottom: sp.xs },
    mRow: { flexDirection: 'row' as const, alignItems: 'flex-end' as const, gap: sp.sm },
    mPercent: { fontSize: 56, fontWeight: '800' as const, color: c.textPrimary, lineHeight: 64 },
    mStatus: { ...ty.h3, color: c.primary },
    mSub: { ...ty.bodySmall, color: c.textSecondary },
    secHeader: {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      marginTop: sp.lg, marginBottom: sp.sm,
    },
    secTitle: { ...ty.h3, color: c.textPrimary },
    countBadge: {
      backgroundColor: c.surfaceSecondary,
      paddingHorizontal: sp.sm, paddingVertical: 4,
      borderRadius: r.full,
    },
    countText: { ...ty.label, color: c.textSecondary },
    seeAll: { ...ty.body, color: c.primary, fontWeight: '600' as const },
    upcomingCard: {
      backgroundColor: c.surfaceSecondary,
      borderRadius: r.lg, padding: sp.md, marginBottom: sp.sm,
    },
    upcomingTop: { flexDirection: 'row' as const, justifyContent: 'space-between' as const, marginBottom: 4 },
    upcomingLbl: { ...ty.label, color: c.textTertiary },
    calIcon: { fontSize: 16 },
    upcomingTitle: { ...ty.body, color: c.textPrimary, fontWeight: '600' as const, marginBottom: 4 },
    upcomingDesc: { ...ty.bodySmall, color: c.textSecondary },
    miniRow: { flexDirection: 'row' as const, gap: sp.sm, marginTop: sp.sm },
    miniCard: { flex: 1, backgroundColor: c.surface, borderRadius: r.lg, padding: sp.md },
    miniLbl: { ...ty.label, color: c.textTertiary, marginBottom: 4 },
    miniTitle: { ...ty.body, color: c.textPrimary, fontWeight: '600' as const },
    miniTime: { ...ty.bodySmall, color: c.textSecondary, marginTop: 2 },
    schedCard: {
      flex: 1, backgroundColor: c.surface, borderRadius: r.lg, padding: sp.md,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      borderWidth: 1.5, borderColor: c.border,
      gap: sp.xs,
    },
    schedIcon: { fontSize: 22, color: c.textTertiary },
    schedText: { ...ty.bodySmall, color: c.textSecondary },
    fab: {
      position: 'absolute' as const, bottom: 90, right: sp.lg,
      width: 56, height: 56, borderRadius: 28,
      backgroundColor: c.primary,
      alignItems: 'center' as const, justifyContent: 'center' as const,
      elevation: 8,
    },
    fabIcon: { fontSize: 28, color: c.textOnPrimary, lineHeight: 32 },
  }));

  const { getTodayTasks, getCompletedTasks, isLoading, error, clearError } = useTaskStore();
  const { profile } = useUserStore();

  const todayTasks    = getTodayTasks();
  const completedToday = getCompletedTasks().filter(
    (t) => t.date === format(new Date(), 'yyyy-MM-dd')
  );
  const total   = todayTasks.length + completedToday.length;
  const percent = total > 0 ? Math.round((completedToday.length / total) * 100) : 0;
  const status  = percent >= 80 ? 'Focusing' : percent >= 50 ? 'On Track' : 'Getting Started';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.appBar}>
        <View style={styles.appBarLeft}>
          <Avatar name={profile.name} uri={profile.avatar} size="sm" />
          <Text style={styles.appBarTitle}>Kinetic Flow</Text>
        </View>
        <TouchableOpacity onPress={() => router.push('/(tabs)/profile/settings')}>
          <Text style={styles.settingsIcon}>⚙</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.momentumWrap}>
          <Text style={styles.mLabel}>DAILY MOMENTUM</Text>
          <View style={styles.mRow}>
            <Text style={styles.mPercent}>{percent}%</Text>
            <View>
              <Text style={styles.mStatus}>{status}</Text>
              <Text style={styles.mSub}>
                {completedToday.length} Of {total} Tasks Done
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.secHeader}>
          <Text style={styles.secTitle}>Today</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{todayTasks.length} TASKS</Text>
          </View>
        </View>

        <ScreenState
          isLoading={isLoading}
          error={error}
          isEmpty={todayTasks.length === 0}
          onRetry={clearError}
          emptyIcon="📋"
          emptyTitle="Tidak Ada Tugas Hari Ini"
          emptyDescription="Tambahkan Tugas Baru Dengan Tombol +"
          emptyActionLabel="Tambah Tugas"
          onEmptyAction={() => router.push('/add-task')}
        >
          {todayTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </ScreenState>

        <View style={styles.secHeader}>
          <Text style={styles.secTitle}>Upcoming</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.upcomingCard}>
          <View style={styles.upcomingTop}>
            <Text style={styles.upcomingLbl}>TOMORROW</Text>
            <Text style={styles.calIcon}>📅</Text>
          </View>
          <Text style={styles.upcomingTitle}>Client Presentation : Kinetic Project</Text>
          <Text style={styles.upcomingDesc}>Check Wireframes & Slide Deck Content</Text>
        </View>

        <View style={styles.miniRow}>
          <View style={styles.miniCard}>
            <Text style={styles.miniLbl}>WED, 14</Text>
            <Text style={styles.miniTitle}>Dentist Appt.</Text>
            <Text style={styles.miniTime}>09:00 AM</Text>
          </View>
          <TouchableOpacity style={styles.schedCard}>
            <Text style={styles.schedIcon}>⊕</Text>
            <Text style={styles.schedText}>Schedule</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/add-task')}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}