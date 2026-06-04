import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { YokoMascot } from '@/components/YokoMascot';

const STATS = [
  { label: 'Total XP', value: '1,240', icon: 'star' as const, color: Colors.tertiary },
  { label: 'Day Streak', value: '3', icon: 'flame' as const, color: '#FF8A00' },
  { label: 'Words Learned', value: '87', icon: 'book' as const, color: Colors.primary },
  { label: 'Lessons Done', value: '12', icon: 'checkmark-circle' as const, color: Colors.secondary },
];

const SETTINGS_ITEMS = [
  { label: 'Learning Language', value: 'Spanish', icon: 'language' as const },
  { label: 'Daily Goal', value: '20 min', icon: 'time' as const },
  { label: 'Notifications', value: 'On', icon: 'notifications' as const },
  { label: 'Yokoala Plus', value: 'Free', icon: 'diamond' as const },
];

export default function ProfileScreen() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Avatar section */}
        <View style={styles.avatarSection}>
          <YokoMascot size={100} animate={false} />
          <Text style={styles.userName}>Alex</Text>
          <Text style={styles.userSub}>Learning Spanish · A1 Beginner</Text>
        </View>

        {/* Stats grid */}
        <View style={styles.statsGrid}>
          {STATS.map((stat) => (
            <GlassPanel key={stat.label} radius={Radii.xl} style={styles.statCard}>
              <Ionicons name={stat.icon} size={24} color={stat.color} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </GlassPanel>
          ))}
        </View>

        {/* Settings list */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <GlassPanel radius={Radii.xl} style={styles.settingsList}>
          {SETTINGS_ITEMS.map((item, i) => (
            <Pressable
              key={item.label}
              onPress={() => {
                if (item.label === 'Yokoala Plus') router.push('/premium');
                else router.push('/settings');
              }}
              style={[styles.settingsRow, i < SETTINGS_ITEMS.length - 1 && styles.settingsRowBorder]}
            >
              <Ionicons name={item.icon} size={20} color={Colors.onSurfaceVariant} />
              <Text style={styles.settingsLabel}>{item.label}</Text>
              <Text style={styles.settingsValue}>{item.value}</Text>
              <Ionicons name="chevron-forward" size={16} color={Colors.outline} />
            </Pressable>
          ))}
        </GlassPanel>

        {/* Sign out */}
        <Pressable style={styles.signOutBtn}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  container: { paddingTop: 60, paddingHorizontal: Spacing.margin, paddingBottom: 120 },
  avatarSection: { alignItems: 'center', marginBottom: Spacing.xl, gap: Spacing.sm },
  userName: { ...Typography.headlineLgMobile, color: Colors.onSurface },
  userSub: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md, marginBottom: Spacing.xl },
  statCard: { width: '47%', padding: Spacing.lg, alignItems: 'center', gap: Spacing.xs },
  statValue: { ...Typography.headlineMd, color: Colors.onSurface },
  statLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  sectionTitle: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: Spacing.md },
  settingsList: { padding: 0, overflow: 'hidden' },
  settingsRow: { flexDirection: 'row', alignItems: 'center', padding: Spacing.lg, gap: Spacing.md },
  settingsRowBorder: { borderBottomWidth: 1, borderBottomColor: Colors.outlineVariant },
  settingsLabel: { ...Typography.labelLg, color: Colors.onSurface, flex: 1 },
  settingsValue: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginRight: Spacing.xs },
  signOutBtn: { alignItems: 'center', marginTop: Spacing.xl, padding: Spacing.md },
  signOutText: { ...Typography.labelLg, color: Colors.error },
});
