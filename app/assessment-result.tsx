import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';

const LEVELS = ['A1 — Beginner', 'A2 — Elementary', 'B1 — Intermediate', 'B2 — Upper Intermediate'];

export default function AssessmentResultScreen() {
  const { score = '0', total = '3' } = useLocalSearchParams<{ score: string; total: string }>();
  const s = parseInt(score, 10);
  const t = parseInt(total, 10);
  const pct = Math.round((s / t) * 100);
  const levelIdx = Math.min(Math.floor((s / t) * LEVELS.length), LEVELS.length - 1);

  return (
    <View style={styles.root}>
      {/* Mascot */}
      <YokoMascot size={160} />

      {/* Result card */}
      <GlassPanel radius={Radii.xxl} style={styles.card}>
        <Text style={styles.congrats}>Great job! 🎉</Text>
        <Text style={styles.level}>{LEVELS[levelIdx]}</Text>

        {/* Score ring */}
        <View style={styles.scoreRing}>
          <Text style={styles.scoreNumber}>{pct}%</Text>
          <Text style={styles.scoreLabel}>{s}/{t} correct</Text>
        </View>

        <Text style={styles.desc}>
          We've placed you at this level based on your answers.
          You can always adjust your level later in Settings.
        </Text>
      </GlassPanel>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <GlassPanel radius={Radii.xl} style={styles.statCard}>
          <Ionicons name="time-outline" size={24} color={Colors.secondary} />
          <Text style={styles.statValue}>45s</Text>
          <Text style={styles.statLabel}>Avg. time</Text>
        </GlassPanel>
        <GlassPanel radius={Radii.xl} style={styles.statCard}>
          <Ionicons name="checkmark-circle-outline" size={24} color={Colors.secondary} />
          <Text style={styles.statValue}>{s}</Text>
          <Text style={styles.statLabel}>Correct</Text>
        </GlassPanel>
      </View>

      {/* CTA */}
      <View style={styles.bottomCta}>
        <LiquidButton
          title="Start Learning"
          pill
          iconRight={
            <Ionicons name="arrow-forward" size={18} color={Colors.white} />
          }
          onPress={() => router.replace('/(tabs)')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.margin,
    paddingTop: 80,
    alignItems: 'center',
    gap: Spacing.lg,
  },
  card: {
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
    width: '100%',
  },
  congrats: {
    ...Typography.headlineLgMobile,
    color: Colors.onSurface,
  },
  level: {
    ...Typography.headlineMd,
    color: Colors.primary,
  },
  scoreRing: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.md,
  },
  scoreNumber: {
    ...Typography.headlineLg,
    color: Colors.secondary,
  },
  scoreLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  desc: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statValue: {
    ...Typography.headlineMd,
    color: Colors.onSurface,
  },
  statLabel: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  bottomCta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    backgroundColor: 'rgba(16, 19, 26, 0.80)',
  },
});
