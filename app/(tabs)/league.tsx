import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, Shadows } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';

const LEADERBOARD = [
  { rank: 1, name: 'Sofia', xp: 2450, flag: '🇪🇸', isYou: false },
  { rank: 2, name: 'Kenji', xp: 2120, flag: '🇯🇵', isYou: false },
  { rank: 3, name: 'Alex', xp: 1240, flag: '🇺🇸', isYou: true },
  { rank: 4, name: 'Amélie', xp: 1180, flag: '🇫🇷', isYou: false },
  { rank: 5, name: 'Hans', xp: 980, flag: '🇩🇪', isYou: false },
  { rank: 6, name: 'Yuki', xp: 850, flag: '🇯🇵', isYou: false },
  { rank: 7, name: 'Priya', xp: 720, flag: '🇮🇳', isYou: false },
  { rank: 8, name: 'Marco', xp: 690, flag: '🇮🇹', isYou: false },
];

const MEDAL_COLORS: Record<number, string> = {
  1: '#FFD700',
  2: '#C0C0C0',
  3: '#CD7F32',
};

export default function LeagueScreen() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Bronze League</Text>
        <Text style={styles.subtitle}>Top 3 advance to Silver League</Text>

        {/* Timer */}
        <GlassPanel radius={Radii.full} style={styles.timerPill}>
          <Ionicons name="time-outline" size={16} color={Colors.secondary} />
          <Text style={styles.timerText}>4 days remaining</Text>
        </GlassPanel>

        {/* Leaderboard */}
        <View style={styles.list}>
          {LEADERBOARD.map((user) => {
            const medalColor = MEDAL_COLORS[user.rank];
            return (
              <GlassPanel
                key={user.rank}
                radius={Radii.xl}
                style={[styles.row, user.isYou && styles.rowYou]}
              >
                {/* Rank */}
                <View style={[styles.rankBadge, medalColor ? { backgroundColor: medalColor } : undefined]}>
                  <Text style={[styles.rankText, medalColor ? { color: '#000' } : undefined]}>
                    {user.rank}
                  </Text>
                </View>

                {/* Flag + name */}
                <Text style={styles.flag}>{user.flag}</Text>
                <View style={styles.nameWrap}>
                  <Text style={[styles.name, user.isYou && styles.nameYou]}>
                    {user.name}
                    {user.isYou ? ' (You)' : ''}
                  </Text>
                </View>

                {/* XP */}
                <View style={styles.xpWrap}>
                  <Ionicons name="star" size={14} color={Colors.tertiary} />
                  <Text style={styles.xpText}>{user.xp.toLocaleString()}</Text>
                </View>
              </GlassPanel>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  container: { paddingTop: 60, paddingHorizontal: Spacing.margin, paddingBottom: 120 },
  title: { ...Typography.headlineXlMobile, color: Colors.onSurface, textAlign: 'center' },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, textAlign: 'center', marginTop: Spacing.xs, marginBottom: Spacing.lg },
  timerPill: { flexDirection: 'row', alignItems: 'center', alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 8, gap: Spacing.xs, marginBottom: Spacing.xl },
  timerText: { ...Typography.labelSm, color: Colors.secondary },
  list: { gap: Spacing.sm },
  row: { flexDirection: 'row', alignItems: 'center', padding: Spacing.md, gap: Spacing.md },
  rowYou: { borderColor: Colors.primary, borderWidth: 2, backgroundColor: 'rgba(49, 146, 252, 0.08)' },
  rankBadge: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  rankText: { ...Typography.labelLg, color: Colors.onSurface },
  flag: { fontSize: 24 },
  nameWrap: { flex: 1 },
  name: { ...Typography.labelLg, color: Colors.onSurface },
  nameYou: { color: Colors.primary },
  xpWrap: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  xpText: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
});
