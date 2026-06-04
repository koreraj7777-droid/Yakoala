import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, Shadows, GlassEffects } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';
import { LinearGradient } from 'expo-linear-gradient';

export default function LessonCompleteScreen() {
  return (
    <View style={styles.root}>
      {/* Ambient background gradient */}
      <LinearGradient
        colors={['rgba(71, 240, 246, 0.2)', 'transparent', 'rgba(49, 146, 252, 0.2)']}
        style={StyleSheet.absoluteFill}
      />
      
      {/* Confetti / particles would go here */}

      <View style={styles.content}>
        <Text style={styles.title}>Lesson Complete!</Text>
        
        <YokoMascot size={200} animate={true} />
        
        <View style={styles.statsRow}>
          <GlassPanel radius={Radii.xl} style={styles.statCard}>
            <View style={styles.iconWrapStreak}>
              <Ionicons name="flame" size={24} color="#FF8A00" />
            </View>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </GlassPanel>

          <GlassPanel radius={Radii.xl} style={styles.statCard}>
            <View style={styles.iconWrapXp}>
              <Ionicons name="star" size={24} color={Colors.tertiary} />
            </View>
            <Text style={styles.statValue}>+20</Text>
            <Text style={styles.statLabel}>XP Earned</Text>
          </GlassPanel>
        </View>

        <GlassPanel radius={Radii.xl} style={styles.insightCard}>
          <Text style={styles.insightTitle}>Accuracy: 95%</Text>
          <Text style={styles.insightText}>
            You're doing great with pronunciation! Next time, focus on the rolled 'r' sound.
          </Text>
        </GlassPanel>
      </View>

      <View style={styles.bottomArea}>
        <LiquidButton
          title="Continue"
          pill
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 100,
    paddingHorizontal: Spacing.margin,
    gap: Spacing.xl,
  },
  title: {
    ...Typography.headlineXlMobile,
    color: Colors.secondary,
    textAlign: 'center',
    ...Shadows.glow(Colors.secondary, 20),
  },
  statsRow: { flexDirection: 'row', gap: Spacing.md, width: '100%' },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconWrapStreak: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 138, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  iconWrapXp: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(202, 190, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  statValue: { ...Typography.headlineMd, color: Colors.onSurface },
  statLabel: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  insightCard: {
    width: '100%',
    padding: Spacing.lg,
    backgroundColor: 'rgba(49, 146, 252, 0.15)',
    borderColor: Colors.primaryContainer,
  },
  insightTitle: { ...Typography.labelLg, color: Colors.primary, marginBottom: Spacing.xs },
  insightText: { ...Typography.bodyMd, color: Colors.onSurface },
  bottomArea: {
    padding: Spacing.lg,
    paddingBottom: 40,
  },
});
