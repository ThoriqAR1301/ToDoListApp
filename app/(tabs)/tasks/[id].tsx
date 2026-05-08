import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { format } from 'date-fns';
import { useColors } from '../../../context/ThemeContext';
import { useThemedStyles } from '../../../hooks/useThemedStyles';
import { useTaskStore } from '../../../store/taskStore';
import { ScreenHeader, Badge, Button, SubtaskItem, AvatarGroup, ScreenState } from '../../../components';
import { Radius, Spacing, Typography } from '../../../constants/theme';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { getTaskById, toggleSubtask, toggleTask, deleteTask } = useTaskStore();
  const task = getTaskById(id);

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    badges: { flexDirection: 'row' as const, gap: sp.xs, marginBottom: sp.md, flexWrap: 'wrap' as const },
    title: { ...ty.h1, color: c.textPrimary, marginBottom: sp.md },
    metaRow: { flexDirection: 'row' as const, gap: sp.md, marginBottom: sp.lg },
    metaItem: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 6 },
    metaIcon: { fontSize: 16 },
    metaText: { ...ty.body, color: c.textSecondary },
    sectionLbl: { ...ty.label, color: c.textTertiary, marginBottom: sp.sm, marginTop: sp.lg },
    desc: { ...ty.body, color: c.textSecondary, lineHeight: 24 },
    imgPlaceholder: {
      height: 200, backgroundColor: c.surfaceSecondary,
      borderRadius: r.lg, marginVertical: sp.md,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    imgText: { fontSize: 40 },
    addSubtask: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      gap: sp.sm, paddingVertical: sp.sm, marginTop: sp.xs,
    },
    addSubtaskText: { ...ty.body, color: c.primary, fontWeight: '600' as const },
    collabBox: {
      backgroundColor: c.surfaceSecondary,
      borderRadius: r.lg, padding: sp.md,
      marginTop: sp.sm, marginBottom: sp.xl,
    },
    collabLbl: { ...ty.label, color: c.textTertiary, marginBottom: sp.sm },
    footer: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      gap: sp.sm, padding: sp.md,
      paddingBottom: sp.lg,
      backgroundColor: c.background,
    },
    deleteBtn: {
      width: 48, height: 48, borderRadius: r.md,
      backgroundColor: c.dangerLight,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    deleteIcon:{ fontSize: 20 },
  }));

  if (!task) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader title="Detail Tugas" showBack />
        <ScreenState
          isEmpty
          emptyIcon="🔍"
          emptyTitle="Tugas Tidak Ditemukan"
          emptyDescription="Tugas Ini Mungkin Sudah Dihapus"
        >
          <></>
        </ScreenState>
      </SafeAreaView>
    );
  }

  const handleComplete = async () => {
    await toggleTask(task.id);
    router.back();
  };

  const handleDelete = () => {
    Alert.alert(
      'Hapus Tugas',
      `Yakin Ingin Menghapus "${task.title}"?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            await deleteTask(task.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        showBack
        title="Kinetic Flow"
        rightIcon="✎"
        onRightPress={() => {}}
      />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {task.tags && task.tags.length > 0 && (
          <View style={styles.badges}>
            {task.tags.map((tag) => (
              <Badge
                key={tag}
                label={tag}
                variant={tag.includes('HIGH') ? 'high' : 'deep'}
              />
            ))}
          </View>
        )}

        <Text style={styles.title}>{task.title}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>📅</Text>
            <Text style={styles.metaText}>
              {format(new Date(task.date), 'MMM dd, yyyy')}
            </Text>
          </View>
          {task.time && (
            <View style={styles.metaItem}>
              <Text style={styles.metaIcon}>🕐</Text>
              <Text style={styles.metaText}>{task.time}</Text>
            </View>
          )}
        </View>

        {task.description && (
          <>
            <Text style={styles.sectionLbl}>PROJECT SCOPE</Text>
            <Text style={styles.desc}>{task.description}</Text>
          </>
        )}

        <View style={styles.imgPlaceholder}>
          <Text style={styles.imgText}>🖼</Text>
        </View>

        {task.subtasks.length > 0 && (
          <>
            <Text style={styles.sectionLbl}>EXECUTION ROADMAP</Text>
            {task.subtasks.map((subtask) => (
              <SubtaskItem
                key={subtask.id}
                subtask={subtask}
                onToggle={() => toggleSubtask(task.id, subtask.id)}
              />
            ))}
          </>
        )}

        <TouchableOpacity style={styles.addSubtask}>
          <Text style={{ color: colors.primary, fontSize: 18 }}>+</Text>
          <Text style={styles.addSubtaskText}>Add Subtask</Text>
        </TouchableOpacity>

        {task.collaborators.length > 0 && (
          <View style={styles.collabBox}>
            <Text style={styles.collabLbl}>COLLABORATORS</Text>
            <AvatarGroup
              names={task.collaborators.map((c) => c.name)}
              max={3}
              size="sm"
            />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={task.completed ? '✓ Completed' : '✓ Mark As Complete'}
          onPress={handleComplete}
          variant={task.completed ? 'secondary' : 'primary'}
          fullWidth
          style={{ flex: 1, borderRadius: 16 }}
        />
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
          <Text style={styles.deleteIcon}>🗑</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}