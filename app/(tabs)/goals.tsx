import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, Shadows } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';

const DAILY_GOALS = [
  { id: 'xp', label: 'Earn 50 XP', current: 30, target: 50, icon: 'star' as const, color: Colors.tertiary },
  { id: 'time', label: '20 min practice', current: 12, target: 20, icon: 'time' as const, color: Colors.secondary },
  { id: 'lesson', label: 'Complete 1 lesson', current: 0, target: 1, icon: 'book' as const, color: Colors.primary },
];

const ACHIEVEMENTS = [
  { id: 'streak3', label: '3-Day Streak', icon: '🔥', unlocked: true },
  { id: 'first_lesson', label: 'First Lesson', icon: '🎓', unlocked: true },
  { id: 'vocab50', label: '50 Words Learned', icon: '📚', unlocked: true },
  { id: 'streak7', label: '7-Day Streak', icon: '🔥', unlocked: false },
  { id: 'perfect', label: 'Perfect Score', icon: '💎', unlocked: false },
  { id: 'vocab100', label: '100 Words', icon: '📖', unlocked: false },
];

export default function GoalsScreen() {
  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Daily Goals</Text>
        <Text style={styles.subtitle}>Keep the streak alive!</Text>

        {/* Daily goals */}
        <View style={styles.goalsSection}>
          {DAILY_GOALS.map((goal) => {
            const pct = Math.min((goal.current / goal.target) * 100, 100);
            return (
              <GlassPanel key={goal.id} radius={Radii.xl} style={styles.goalCard}>
                <View style={styles.goalHeader}>
                  <Ionicons name={goal.icon} size={22} color={goal.color} />
                  <Text style={styles.goalLabel}>{goal.label}</Text>
                  <Text style={styles.goalCount}>{goal.current}/{goal.target}</Text>
                </View>
                <View style={styles.progressTrack}>
                  <View style={[styles.progressFill, { width: `${pct}%`, backgroundColor: goal.color }]} />
                </View>
              </GlassPanel>
            );
          })}
        </View>

        {/* Weekly overview */}
        <Text style={styles.sectionTitle}>This Week</Text>
        <GlassPanel radius={Radii.xl} style={styles.weekCard}>
          <View style={styles.weekDays}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => {
              const completed = i < 3;
              const today = i === 2;
              return (
                <View key={i} style={styles.dayCol}>
                  <View style={[styles.dayDot, completed && styles.dayDotCompleted, today && styles.dayDotToday]}>
                    {completed && <Ionicons name="checkmark" size={14} color={Colors.white} />}
                  </View>
                  <Text style={[styles.dayLabel, today && styles.dayLabelToday]}>{d}</Text>
                </View>
              );
            })}
          </View>
        </GlassPanel>

        {/* Achievements */}
        <Text style={styles.sectionTitle}>Achievements</Text>
        <View style={styles.achievementsGrid}>
          {ACHIEVEMENTS.map((a) => (
            <GlassPanel key={a.id} radius={Radii.xl} style={[styles.achieveCard, !a.unlocked && styles.achieveLocked]}>
              <Text style={styles.achieveIcon}>{a.icon}</Text>
              <Text style={[styles.achieveLabel, !a.unlocked && styles.achieveLabelLocked]}>{a.label}</Text>
              {!a.unlocked && <Ionicons name="lock-closed" size={14} color={Colors.outline} />}
            </GlassPanel>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  container: { paddingTop: 60, paddingHorizontal: Spacing.margin, paddingBottom: 120 },
  title: { ...Typography.headlineXlMobile, color: Colors.onSurface },
  subtitle: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginTop: Spacing.xs, marginBottom: Spacing.xl },
  goalsSection: { gap: Spacing.md, marginBottom: Spacing.xl },
  goalCard: { padding: Spacing.lg, gap: Spacing.md },
  goalHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  goalLabel: { ...Typography.labelLg, color: Colors.onSurface, flex: 1 },
  goalCount: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  progressTrack: { height: 6, borderRadius: 3, backgroundColor: Colors.surfaceContainerHighest, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  sectionTitle: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: Spacing.md },
  weekCard: { padding: Spacing.lg, marginBottom: Spacing.xl },
  weekDays: { flexDirection: 'row', justifyContent: 'space-around' },
  dayCol: { alignItems: 'center', gap: Spacing.xs },
  dayDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.surfaceContainerHigh, alignItems: 'center', justifyContent: 'center' },
  dayDotCompleted: { backgroundColor: Colors.secondary },
  dayDotToday: { ...Shadows.glow(Colors.secondary, 10) },
  dayLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  dayLabelToday: { color: Colors.secondary },
  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  achieveCard: { width: '47%', padding: Spacing.md, alignItems: 'center', gap: Spacing.xs },
  achieveLocked: { opacity: 0.4 },
  achieveIcon: { fontSize: 32 },
  achieveLabel: { ...Typography.labelSm, color: Colors.onSurface, textAlign: 'center' },
  achieveLabelLocked: { color: Colors.outline },
});
