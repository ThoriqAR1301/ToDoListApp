import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors } from '../../../context/ThemeContext';
import { useThemedStyles } from '../../../hooks/useThemedStyles';
import { ScreenHeader } from '../../../components';
import { Radius, Spacing, Typography } from '../../../constants/theme';

const DEVICES = [
  { id: 'd1', icon: '💻', name: 'MacBook Pro 14"', info: 'Jakarta, Indonesia • Safari Di macOS Sonoma', isCurrent: true },
  { id: 'd2', icon: '📱', name: 'iPhone 15 Pro', info: 'Bandung, Indonesia • SmartNote App v2.4.1', isCurrent: false },
  { id: 'd3', icon: '📱', name: 'iPad Pro 12.9"', info: 'Jakarta, Indonesia • SmartNote App v2.4.1', isCurrent: false },
];

export default function SecurityScreen() {
  const colors = useColors();
  const [twoFA, setTwoFA] = React.useState(true);

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    pageTitle: { ...ty.h1, color: c.textPrimary, marginTop: sp.lg },
    pageDesc: { ...ty.body, color: c.textSecondary, lineHeight: 24, marginBottom: sp.lg },
    card: {
      backgroundColor: c.surface, borderRadius: r.lg,
      padding: sp.md, marginBottom: sp.md,
    },
    cardIcon: { fontSize: 28, marginBottom: sp.sm },
    cardTitle: { ...ty.h3, color: c.textPrimary, marginBottom: 4 },
    cardDesc: { ...ty.bodySmall, color: c.textSecondary, lineHeight: 20 },
    link: { ...ty.body, color: c.primary, fontWeight: '600' as const, marginTop: sp.md },
    twoFARow: {
      flexDirection: 'row' as const, alignItems: 'flex-start' as const,
      justifyContent: 'space-between' as const,
    },
    twoFAInfo: { flex: 1, marginRight: sp.md },
    activeBadge: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      backgroundColor: c.surfaceSecondary, borderRadius: r.sm,
      paddingHorizontal: sp.sm, paddingVertical: sp.xs,
      marginTop: sp.sm, alignSelf: 'flex-start' as const,
      gap: 6,
    },
    activeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: c.success },
    activeText: { ...ty.label, color: c.textSecondary },
    devHeader: {
      flexDirection: 'row' as const,
      justifyContent: 'space-between' as const,
      alignItems: 'flex-start' as const,
      marginBottom: sp.md,
    },
    devTitle: { ...ty.h3, color: c.textPrimary },
    devLogout: { ...ty.bodySmall, color: c.danger, fontWeight: '600' as const, textAlign: 'right' as const },
    devItem: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      paddingVertical: sp.sm, gap: sp.sm,
      borderTopWidth: 1, borderTopColor: c.borderLight,
    },
    devIcon: { fontSize: 22, width: 32, textAlign: 'center' as const },
    devInfo: { flex: 1 },
    devName: { ...ty.body, color: c.textPrimary, fontWeight: '500' as const },
    devMeta: { ...ty.bodySmall, color: c.textSecondary, marginTop: 2 },
    devCurrent: {
      ...ty.label, color: c.primary,
      backgroundColor: c.primaryLight,
      paddingHorizontal: 8, paddingVertical: 2,
      borderRadius: r.full,
    },
    devLogoutIcon: { fontSize: 18, color: c.textTertiary },
    secRow: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      gap: sp.sm, paddingVertical: sp.sm,
      borderTopWidth: 1, borderTopColor: c.borderLight,
    },
    secIcon: { fontSize: 20, width: 32, textAlign: 'center' as const },
    secInfo: { flex: 1 },
    secTitle: { ...ty.body, color: c.textPrimary, fontWeight: '500' as const },
    secDesc: { ...ty.bodySmall, color: c.textSecondary, marginTop: 2 },
    secLink: { ...ty.label, color: c.primary, fontWeight: '600' as const },
    helpCard: {
      backgroundColor: c.surfaceSecondary, borderRadius: r.lg,
      padding: sp.lg, marginBottom: sp.xl,
      alignItems: 'center' as const,
    },
    helpTitle: { ...ty.h3, color: c.textPrimary, marginBottom: 4 },
    helpDesc: { ...ty.bodySmall, color: c.textSecondary, textAlign: 'center' as const, marginBottom: sp.md },
    helpBtns: { flexDirection: 'row' as const, gap: sp.sm },
    helpBtn: {
      paddingHorizontal: sp.lg, paddingVertical: sp.sm,
      borderRadius: r.full, borderWidth: 1, borderColor: c.border,
    },
    helpBtnPrimary: { backgroundColor: c.primary, borderColor: c.primary },
    helpBtnText: { ...ty.body, color: c.textSecondary, fontWeight: '500' as const },
    helpBtnTextPrimary: { color: c.textOnPrimary },
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Keamanan" showBack />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageTitle}>Pusat Keamanan</Text>
        <Text style={styles.pageDesc}>
          Lindungi Catatan Dan Ide Kreatif Anda Dengan Protokol Keamanan Tingkat Lanjut
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardIcon}>🔑</Text>
          <Text style={styles.cardTitle}>Ubah Kata Sandi</Text>
          <Text style={styles.cardDesc}>
            Terakhir Diperbarui 3 Bulan Yang Lalu. Gunakan Kombinasi Simbol Dan Angka Untuk Keamanan Maksimal
          </Text>
          <TouchableOpacity>
            <Text style={styles.link}>Perbarui Sekarang ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.twoFARow}>
            <View style={styles.twoFAInfo}>
              <Text style={styles.cardIcon}>🛡</Text>
              <Text style={styles.cardTitle}>Otentikasi Dua Faktor (2FA)</Text>
              <Text style={styles.cardDesc}>
                Tambahkan Lapisan Keamanan Ekstra Pada Akun Anda Dengan Kode Verifikasi Dari Perangkat Seluler
              </Text>
              {twoFA && (
                <View style={styles.activeBadge}>
                  <View style={styles.activeDot} />
                  <Text style={styles.activeText}>AKTIF : GOOGLE AUTHENTICATOR</Text>
                </View>
              )}
            </View>
            <Switch
              value={twoFA}
              onValueChange={setTwoFA}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.textOnPrimary}
            />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.devHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.devTitle}>Perangkat Terhubung</Text>
              <Text style={styles.cardDesc}>Kelola Perangkat Yang Memiliki Akses Ke Akun SmartNote Anda</Text>
            </View>
            <TouchableOpacity>
              <Text style={styles.devLogout}>Keluar dari{'\n'}Semua Sesi</Text>
            </TouchableOpacity>
          </View>
          {DEVICES.map((device) => (
            <View key={device.id} style={styles.devItem}>
              <Text style={styles.devIcon}>{device.icon}</Text>
              <View style={styles.devInfo}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.devName}>{device.name}</Text>
                  {device.isCurrent && (
                    <Text style={styles.devCurrent}>SESI INI</Text>
                  )}
                </View>
                <Text style={styles.devMeta}>{device.info}</Text>
              </View>
              <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={styles.devLogoutIcon}>↪</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          {[
            { icon: '🕐', title: 'Log Aktivitas', desc: 'Lihat Riwayat Login Dan Perubahan Keamanan Akun Anda', link: 'LIHAT LOG' },
            { icon: '🔒', title: 'Enkripsi Data', desc: 'Aktifkan Enkripsi end-to-end Untuk Catatan Sensitif Anda', link: 'KONFIGURASI' },
            { icon: '✉️', title: 'Notifikasi Login', desc: 'Dapatkan Peringatan Instan Jika Ada Akses Mencurigakan', link: 'ATUR NOTIFIKASI' },
          ].map((item, i) => (
            <View key={i} style={styles.secRow}>
              <Text style={styles.secIcon}>{item.icon}</Text>
              <View style={styles.secInfo}>
                <Text style={styles.secTitle}>{item.title}</Text>
                <Text style={styles.secDesc}>{item.desc}</Text>
                <TouchableOpacity>
                  <Text style={styles.secLink}>{item.link}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.helpCard}>
          <Text style={styles.helpTitle}>Butuh Bantuan?</Text>
          <Text style={styles.helpDesc}>
            Hubungi Tim Dukungan Kami Jika Anda Menemukan Aktivitas Yang Tidak Sah
          </Text>
          <View style={styles.helpBtns}>
            <TouchableOpacity style={styles.helpBtn}>
              <Text style={styles.helpBtnText}>Pusat Bantuan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.helpBtn, styles.helpBtnPrimary]}>
              <Text style={[styles.helpBtnText, styles.helpBtnTextPrimary]}>Kontak Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}