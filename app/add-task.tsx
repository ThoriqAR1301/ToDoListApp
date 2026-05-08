import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { format, addDays } from 'date-fns';
import { useColors } from '../context/ThemeContext';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { useTaskStore } from '../store/taskStore';
import { Button } from '../components';
import { Priority } from '../types';
import { Radius, Spacing, Typography } from '../constants/theme';

const INTENSITY_OPTIONS: { value: Priority; label: string; icon: string }[] = [
  { value: 'high', label: 'High Priority', icon: '🔴' },
  { value: 'steady', label: 'Steady Pace', icon: '📈' },
  { value: 'low', label: 'Low Focus', icon: '🟢' },
];

export default function AddTaskScreen() {
  const colors = useColors();
  const { addTask } = useTaskStore();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('steady');
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(new Date(), i);
    return {
      label: format(d, 'EEE')[0].toUpperCase(),
      date: format(d, 'yyyy-MM-dd'),
      day: format(d, 'd'),
    };
  });

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    header: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      paddingHorizontal: sp.md, paddingVertical: sp.sm,
    },
    headerClose: { fontSize: 22, color: c.textSecondary, padding: sp.xs },
    headerTitle: { ...ty.h3, color: c.textPrimary },
    headerSave: { ...ty.body, color: c.primary, fontWeight: '600' as const, padding: sp.xs },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    tagLine: { ...ty.label, color: c.primary, marginBottom: sp.xs, marginTop: sp.lg },
    heroTitle: { ...ty.h1, color: c.textPrimary, marginBottom: sp.lg },
    inputLabel: { ...ty.label, color: c.textTertiary, marginBottom: sp.xs },
    input: {
      backgroundColor: c.surfaceSecondary, borderRadius: r.md,
      padding: sp.md, color: c.textPrimary,
      ...ty.body, marginBottom: sp.md,
    },
    textArea: {
      backgroundColor: c.surfaceSecondary, borderRadius: r.md,
      padding: sp.md, color: c.textPrimary,
      ...ty.body, height: 100, textAlignVertical: 'top' as const,
      marginBottom: sp.md,
    },
    card: {
      backgroundColor: c.surface, borderRadius: r.lg,
      padding: sp.md, marginBottom: sp.md,
    },
    cardHeader: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      gap: sp.sm, marginBottom: sp.md,
    },
    cardIcon: {
      width: 36, height: 36, borderRadius: 10,
      backgroundColor: c.primaryLight,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    cardIconText: { fontSize: 18 },
    cardLabel: { ...ty.label, color: c.textTertiary },
    calNav: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      justifyContent: 'space-between' as const, marginBottom: sp.sm,
    },
    calNavArrow: { fontSize: 18, color: c.textSecondary, padding: sp.xs },
    calMonth: { ...ty.body, color: c.textPrimary, fontWeight: '600' as const },
    calRow: { flexDirection: 'row' as const, justifyContent: 'space-between' as const },
    calDay: {
      alignItems: 'center' as const, gap: 4,
      paddingVertical: sp.xs,
      flex: 1,
    },
    calDayLabel: { ...ty.label, color: c.textTertiary },
    calDayNum: {
      width: 34, height: 34, borderRadius: 17,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    calDayText: { ...ty.body, color: c.textPrimary, fontWeight: '500' as const },
    calDayActive: { backgroundColor: c.primary },
    calDayTextActive: { color: c.textOnPrimary, fontWeight: '700' as const },
    intensityOpt: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      gap: sp.sm, padding: sp.md,
      borderRadius: r.md, marginBottom: sp.sm,
      borderWidth: 1.5, borderColor: 'transparent',
      backgroundColor: c.surfaceSecondary,
    },
    intensityActive: {
      borderColor: c.primary,
      backgroundColor: c.primaryLight,
    },
    intensityIcon: { fontSize: 16 },
    intensityLabel: { ...ty.body, color: c.textPrimary, flex: 1 },
    intensityCheck: { fontSize: 16, color: c.primary },
    errorText: { ...ty.bodySmall, color: c.danger, marginBottom: sp.sm },
    footer: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      padding: sp.md, paddingBottom: sp.lg,
      gap: sp.md,
    },
    cancelText: { ...ty.body, color: c.textSecondary, padding: sp.sm },
  }));

  const handleSave = async () => {
    if (!title.trim()) {
      setError('Judul Tugas Tidak Boleh Kosong');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      await addTask({
        title: title.trim(),
        description: description.trim(),
        priority,
        date: selectedDate,
        tags: priority === 'high' ? ['HIGH PRIORITY'] : [],
      });
      router.back();
    } catch {
      setError('Gagal Menyimpan Tugas. Coba Lagi');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.headerClose}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Task</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.headerSave}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.tagLine}>TASK CREATION</Text>
        <Text style={styles.heroTitle}>Define Your{'\n'}Next Move</Text>

        <Text style={styles.inputLabel}>THE OBJECTIVE</Text>
        <TextInput
          style={styles.input}
          placeholder="What Needs To Be Done?"
          placeholderTextColor={colors.textTertiary}
          value={title}
          onChangeText={(t) => { setTitle(t); setError(''); }}
        />

        <Text style={styles.inputLabel}>CONTEXT & DETAILS</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Add Any Specific Requirements Or Links..."
          placeholderTextColor={colors.textTertiary}
          value={description}
          onChangeText={setDescription}
          multiline
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.cardIcon}>
              <Text style={styles.cardIconText}>📅</Text>
            </View>
            <Text style={styles.cardLabel}>TIMELINE</Text>
          </View>
          <View style={styles.calNav}>
            <Text style={styles.calNavArrow}>‹</Text>
            <Text style={styles.calMonth}>
              {format(new Date(selectedDate), 'MMMM yyyy')}
            </Text>
            <Text style={styles.calNavArrow}>›</Text>
          </View>
          <View style={styles.calRow}>
            {weekDays.map((d) => {
              const isActive = d.date === selectedDate;
              return (
                <TouchableOpacity
                  key={d.date}
                  style={styles.calDay}
                  onPress={() => setSelectedDate(d.date)}
                >
                  <Text style={styles.calDayLabel}>{d.label}</Text>
                  <View style={[styles.calDayNum, isActive && styles.calDayActive]}>
                    <Text style={[styles.calDayText, isActive && styles.calDayTextActive]}>
                      {d.day}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.cardIcon, { backgroundColor: colors.accentLight }]}>
              <Text style={styles.cardIconText}>❗</Text>
            </View>
            <Text style={styles.cardLabel}>INTENSITY</Text>
          </View>
          {INTENSITY_OPTIONS.map((opt) => {
            const isActive = priority === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[styles.intensityOpt, isActive && styles.intensityActive]}
                onPress={() => setPriority(opt.value)}
              >
                <Text style={styles.intensityIcon}>{opt.icon}</Text>
                <Text style={styles.intensityLabel}>{opt.label}</Text>
                {isActive && <Text style={styles.intensityCheck}>📈</Text>}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
        <Button
          label="Save Task"
          onPress={handleSave}
          loading={isLoading}
          size="lg"
          style={{ flex: 1, borderRadius: Radius.xl }}
        />
      </View>
    </SafeAreaView>
  );
}