import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useColors, useTheme } from '../../../context/ThemeContext';
import { useThemedStyles } from '../../../hooks/useThemedStyles';
import { useUserStore } from '../../../store/userStore';
import { Avatar } from '../../../components';
import { Radius, Spacing, Typography } from '../../../constants/theme';

interface MenuItemProps {
  icon: string;
  label: string;
  onPress: () => void;
  colors: any;
  styles: any;
}

function MenuItem({ icon, label, onPress, colors, styles }: MenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.menuIcon}>
        <Text style={styles.menuIconText}>{icon}</Text>
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const { isDark, toggleTheme } = useTheme();
  const { profile, logout } = useUserStore();

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1 },
    header: { alignItems: 'center' as const, paddingVertical: sp.xl },
    name: { ...ty.h2, color: c.textPrimary, marginTop: sp.md },
    email: { ...ty.body, color: c.textSecondary, marginTop: 4 },
    premiumBadge: {
      backgroundColor: c.primaryLight, paddingHorizontal: sp.md,
      paddingVertical: sp.xs, borderRadius: r.full, marginTop: sp.sm,
    },
    premiumText: { ...ty.label, color: c.primary },
    section: {
      backgroundColor: c.surface, borderRadius: r.lg,
      marginHorizontal: sp.md, marginBottom: sp.md,
      overflow: 'hidden' as const,
    },
    sectionLbl: {
      ...ty.label, color: c.textTertiary,
      paddingHorizontal: sp.md, paddingTop: sp.md, paddingBottom: sp.sm,
    },
    menuItem: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      paddingHorizontal: sp.md, paddingVertical: sp.md,
      gap: sp.sm,
      borderTopWidth: 1, borderTopColor: c.borderLight,
    },
    menuIcon: {
      width: 32, height: 32, borderRadius: 8,
      backgroundColor: c.primaryLight,
      alignItems: 'center' as const, justifyContent: 'center' as const,
    },
    menuIconText: { fontSize: 16 },
    menuLabel: { ...ty.body, color: c.textPrimary, flex: 1 },
    menuArrow: { fontSize: 20, color: c.textTertiary },
    themeRow: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      paddingHorizontal: sp.md, paddingVertical: sp.md,
      gap: sp.sm,
      borderTopWidth: 1, borderTopColor: c.borderLight,
    },
    themeInfo: { flex: 1 },
    themeLabel: { ...ty.body, color: c.textPrimary },
    themeSubLbl: { ...ty.bodySmall, color: c.textSecondary, marginTop: 2 },
    logoutBtn: {
      marginHorizontal: sp.md, marginBottom: sp.sm,
      backgroundColor: c.dangerLight, borderRadius: r.lg,
      padding: sp.md, alignItems: 'center' as const,
      flexDirection: 'row' as const, justifyContent: 'center' as const,
      gap: sp.sm,
    },
    logoutText: { ...ty.body, color: c.danger, fontWeight: '600' as const },
    versionWrap: { alignItems: 'center' as const, paddingBottom: sp.xl },
    appName: { ...ty.body, color: c.textTertiary },
    version: { ...ty.label, color: c.textTertiary, marginTop: 2 },
  }));

  const handleLogout = () => {
    Alert.alert(
      'Keluar',
      'Yakin Ingin Keluar Dari Akun Ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Keluar',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(tabs)/tasks');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Avatar
            name={profile.name}
            uri={profile.avatar}
            size="xl"
            showEditIcon
            onPress={() => router.push('/(tabs)/profile/edit')}
          />
          <Text style={styles.name}>{profile.name}</Text>
          <Text style={styles.email}>{profile.email}</Text>
          {profile.isPremium && (
            <View style={styles.premiumBadge}>
              <Text style={styles.premiumText}>PREMIUM MEMBER</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLbl}>AKUN & PREFERENSI</Text>
          <MenuItem
            icon="👤" label="Edit Profil"
            onPress={() => router.push('/(tabs)/profile/edit')}
            colors={colors} styles={styles}
          />
          <MenuItem
            icon="🛡" label="Keamanan"
            onPress={() => router.push('/(tabs)/profile/security')}
            colors={colors} styles={styles}
          />
          <MenuItem
            icon="🔔" label="Notifikasi"
            onPress={() => {}}
            colors={colors} styles={styles}
          />

          <View style={styles.themeRow}>
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>🌙</Text>
            </View>
            <View style={styles.themeInfo}>
              <Text style={styles.themeLabel}>Tema (Gelap/Terang)</Text>
              <Text style={styles.themeSubLbl}>
                {isDark ? 'Mode Gelap Aktif' : 'Mode Terang Aktif'}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.textOnPrimary}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={{ fontSize: 18 }}>↪</Text>
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>

        <View style={styles.versionWrap}>
          <Text style={styles.appName}>To Do List</Text>
          <Text style={styles.version}>VERSION 2.4.0 (2024)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}