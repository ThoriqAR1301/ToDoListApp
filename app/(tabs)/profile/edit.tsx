import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useColors } from '../../../context/ThemeContext';
import { useThemedStyles } from '../../../hooks/useThemedStyles';
import { useUserStore } from '../../../store/userStore';
import { ScreenHeader, Avatar, Button } from '../../../components';
import { Radius, Spacing, Typography } from '../../../constants/theme';

export default function EditProfileScreen() {
  const colors = useColors();
  const { profile, updateProfile } = useUserStore();

  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [bio, setBio] = useState(profile.bio ?? '');
  const [location, setLocation] = useState(profile.location ?? '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const styles = useThemedStyles((c, sp, r, ty) => ({
    safe: { flex: 1, backgroundColor: c.background },
    scroll: { flex: 1, paddingHorizontal: sp.md },
    avatarWrap: { alignItems: 'center' as const, paddingVertical: sp.xl },
    memberSince: { ...ty.label, color: c.textTertiary, marginTop: sp.sm },
    hint: { ...ty.bodySmall, color: c.textTertiary, marginTop: 2 },
    label: { ...ty.label, color: c.primary, marginBottom: sp.xs, marginTop: sp.md },
    input: {
      backgroundColor: c.surface, borderRadius: r.md,
      padding: sp.md, color: c.textPrimary,
      ...ty.body, borderWidth: 1, borderColor: c.border,
    },
    textArea: {
      backgroundColor: c.surface, borderRadius: r.md,
      padding: sp.md, color: c.textPrimary,
      ...ty.body, height: 120,
      textAlignVertical: 'top' as const,
      borderWidth: 1, borderColor: c.border,
    },
    row: { flexDirection: 'row' as const, gap: sp.sm, marginTop: sp.md },
    halfCard: {
      flex: 1, backgroundColor: c.surface,
      borderRadius: r.md, padding: sp.md,
      borderWidth: 1, borderColor: c.border,
    },
    halfLabel: { ...ty.label, color: c.textTertiary, marginBottom: 4 },
    halfValue: { ...ty.body, color: c.textPrimary, fontWeight: '500' as const },
    errorText: { ...ty.bodySmall, color: c.danger, marginTop: sp.sm },
    footer: {
      flexDirection: 'row' as const, alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      padding: sp.md, paddingBottom: sp.lg, gap: sp.md,
    },
    discardText: { ...ty.body, color: c.textSecondary },
  }));

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Nama Tidak Boleh Kosong');
      return;
    }
    if (!email.includes('@')) {
      setError('Format Email Tidak Valid');
      return;
    }
    setError('');
    setIsLoading(true);
    try {
      await updateProfile({ name: name.trim(), email: email.trim(), bio, location });
      router.back();
    } catch {
      setError('Gagal Menyimpan Profil. Coba Lagi');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Edit Profile" showBack />

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.avatarWrap}>
          <Avatar
            name={profile.name}
            uri={profile.avatar}
            size="xl"
            showEditIcon
          />
          <Text style={styles.memberSince}>MEMBER SINCE {profile.memberSince}</Text>
          <Text style={styles.hint}>Recommended: 1000 × 1000px</Text>
        </View>

        <Text style={styles.label}>NAMA LENGKAP</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={(t) => { setName(t); setError(''); }}
          placeholderTextColor={colors.textTertiary}
          placeholder="Nama lengkap"
        />

        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={(t) => { setEmail(t); setError(''); }}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor={colors.textTertiary}
          placeholder="email@example.com"
        />

        <Text style={styles.label}>BIO</Text>
        <TextInput
          style={styles.textArea}
          value={bio}
          onChangeText={setBio}
          multiline
          placeholderTextColor={colors.textTertiary}
          placeholder="Ceritakan Sedikit Tentang Dirimu..."
        />

        <View style={styles.row}>
          <View style={styles.halfCard}>
            <Text style={styles.halfLabel}>LOCATION</Text>
            <Text style={styles.halfValue}>{location || 'Belum Diset'}</Text>
          </View>
          <View style={styles.halfCard}>
            <Text style={styles.halfLabel}>THEME</Text>
            <Text style={styles.halfValue}>Azure Light</Text>
          </View>
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <View style={{ height: 80 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.discardText}>Discard Changes</Text>
        </TouchableOpacity>
        <Button
          label="Save Changes"
          onPress={handleSave}
          loading={isLoading}
          size="lg"
          style={{ flex: 1, borderRadius: Radius.xl }}
        />
      </View>
    </SafeAreaView>
  );
}