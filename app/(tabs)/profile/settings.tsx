import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useColors, useTheme } from '../../../context/ThemeContext';
import { useThemedStyles } from '../../../hooks/useThemedStyles';
import { ScreenHeader } from '../../../components';
import { Radius, Spacing, Typography } from '../../../constants/theme';

export default function SettingsScreen() {
  const colors = useColors();
  const { isDark, setMode } = useTheme();

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    tag: { ...ty.label, color: c.primary, marginTop: sp.lg, marginBottom: sp.xs },
    pageTitle: { ...ty.h1, color: c.textPrimary, marginBottom: sp.xs },
    pageDesc: { ...ty.body, color: c.textSecondary, lineHeight: 24, marginBottom: sp.xl },
    card: {
      backgroundColor: c.surface, borderRadius: r.lg,
      marginBottom: sp.md, overflow: 'hidden' as const,
    },
    cardHeader: { padding: sp.md, paddingBottom: sp.sm },
    cardIcon: { fontSize: 28, marginBottom: sp.sm },
    cardTitle: { ...ty.h3, color: c.textPrimary },
    cardDesc: { ...ty.bodySmall, color: c.textSecondary, marginTop: 2 },
    menuItem: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      paddingHorizontal: sp.md, paddingVertical: sp.md,
      borderTopWidth: 1, borderTopColor: c.borderLight,
    },
    menuLabel: { ...ty.body, color: c.textPrimary, flex: 1 },
    menuArrow: { fontSize: 18, color: c.textTertiary },
    themeRow: { flexDirection: 'row' as const, gap: sp.sm, padding: sp.md },
    themeBtn: {
      flex: 1, padding: sp.sm, borderRadius: r.md,
      alignItems: 'center' as const, borderWidth: 1.5,
    },
    themeBtnLabel: { ...ty.bodySmall, fontWeight: '600' as const, marginTop: 4 },
    langRow: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      backgroundColor: c.surface, borderRadius: r.lg,
      padding: sp.md, marginBottom: sp.md, gap: sp.sm,
    },
    langIcon: { fontSize: 24 },
    langInfo: { flex: 1 },
    langTitle: { ...ty.body, color: c.textPrimary, fontWeight: '600' as const },
    langSub: { ...ty.bodySmall, color: c.textSecondary },
    langChange: { ...ty.body, color: c.primary, fontWeight: '600' as const },
    aboutRow: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      backgroundColor: c.surface, borderRadius: r.lg,
      padding: sp.md, marginBottom: sp.xl, gap: sp.sm,
    },
    aboutIcon: { fontSize: 24 },
    aboutInfo: { flex: 1 },
    aboutTitle: { ...ty.body, color: c.textPrimary, fontWeight: '600' as const },
    aboutSub: { ...ty.bodySmall, color: c.textSecondary },
    footer: { alignItems: 'center' as const, paddingBottom: sp.xl, gap: 4 },
    footerApp: { ...ty.body, color: c.textTertiary, fontWeight: '600' as const },
    footerSub: { ...ty.label, color: c.textTertiary },
    footerLinks: { flexDirection: 'row' as const, gap: sp.lg, marginTop: sp.sm },
    footerLink: { ...ty.bodySmall, color: c.textTertiary },
  }));

  const THEMES = [
    { value: 'light', label: 'Terang', icon: '☀️' },
    { value: 'dark',  label: 'Gelap',  icon: '🌙' },
  ] as const;

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Settings" showBack />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.tag}>PERSONALIZE WORKSPACE</Text>
        <Text style={styles.pageTitle}>Settings</Text>
        <Text style={styles.pageDesc}>
          Refine Your Creative Environment. Manage Your Identity,
          Visual Preferences, And Localized Experience Within The Digital Atelier
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>👤</Text>
            <Text style={styles.cardTitle}>Akun</Text>
            <Text style={styles.cardDesc}>Manage Your Profile And Subscription Status</Text>
          </View>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push('/(tabs)/profile/edit')}
          >
            <Text style={styles.menuLabel}>Informasi Profil</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.push('/(tabs)/profile/security')}
          >
            <Text style={styles.menuLabel}>Keamanan</Text>
            <Text style={styles.menuArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>🎨</Text>
            <Text style={styles.cardTitle}>Tampilan</Text>
            <Text style={styles.cardDesc}>Customize Themes And Typography</Text>
          </View>
          <View style={styles.themeRow}>
            {THEMES.map((t) => {
              const isActive = isDark ? t.value === 'dark' : t.value === 'light';
              return (
                <TouchableOpacity
                  key={t.value}
                  style={[
                    styles.themeBtn,
                    {
                      borderColor: isActive ? colors.primary : colors.border,
                      backgroundColor: isActive ? colors.primaryLight : colors.surfaceSecondary,
                    },
                  ]}
                  onPress={() => setMode(t.value)}
                >
                  <Text style={{ fontSize: 20 }}>{t.icon}</Text>
                  <Text style={[
                    styles.themeBtnLabel,
                    { color: isActive ? colors.primary : colors.textSecondary },
                  ]}>
                    {t.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.langRow}>
          <Text style={styles.langIcon}>🌐</Text>
          <View style={styles.langInfo}>
            <Text style={styles.langTitle}>Bahasa</Text>
            <Text style={styles.langSub}>Indonesia (ID)</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.langChange}>Ubah</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.aboutRow}>
          <Text style={styles.aboutIcon}>ℹ️</Text>
          <View style={styles.aboutInfo}>
            <Text style={styles.aboutTitle}>Tentang Aplikasi</Text>
            <Text style={styles.aboutSub}>v2.4.0 • Enterprise Edition</Text>
          </View>
          <Text style={{ fontSize: 18, color: colors.textTertiary }}>›</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerApp}>SmartNote</Text>
          <Text style={styles.footerSub}>DESIGNED FOR DIGITAL CRAFTSMEN</Text>
          <View style={styles.footerLinks}>
            {['Privacy', 'Terms', 'Support'].map((l) => (
              <TouchableOpacity key={l}>
                <Text style={styles.footerLink}>{l}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}