import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, GlassEffects } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';

const GOALS = [
  { id: '5', label: '5 min / day', desc: 'Casual', icon: '🌱' },
  { id: '10', label: '10 min / day', desc: 'Regular', icon: '🌿' },
  { id: '15', label: '15 min / day', desc: 'Committed', icon: '🌳' },
  { id: '20', label: '20 min / day', desc: 'Intense', icon: '🔥' },
];

export default function GoalSettingScreen() {
  const [selected, setSelected] = useState('10');

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
        </Pressable>
      </View>

      {/* Mascot */}
      <YokoMascot size={140} />

      {/* Title */}
      <View style={styles.titleBlock}>
        <Text style={styles.title}>Set your daily goal</Text>
        <Text style={styles.subtitle}>
          How much time can you commit each day?
        </Text>
      </View>

      {/* Goal options */}
      <View style={styles.options}>
        {GOALS.map((goal) => {
          const active = selected === goal.id;
          return (
            <Pressable key={goal.id} onPress={() => setSelected(goal.id)}>
              <GlassPanel
                radius={Radii.xl}
                style={[styles.goalCard, active && styles.goalCardActive]}
              >
                <Text style={styles.goalIcon}>{goal.icon}</Text>
                <View style={styles.goalTextWrap}>
                  <Text style={styles.goalLabel}>{goal.label}</Text>
                  <Text style={styles.goalDesc}>{goal.desc}</Text>
                </View>
                {active && (
                  <Ionicons
                    name="checkmark-circle"
                    size={24}
                    color={Colors.secondary}
                  />
                )}
              </GlassPanel>
            </Pressable>
          );
        })}
      </View>

      {/* Bottom CTA */}
      <View style={styles.bottomCta}>
        <LiquidButton
          title="Continue"
          pill
          iconRight={
            <Ionicons name="arrow-forward" size={18} color={Colors.white} />
          }
          onPress={() => router.push('/sign-in')}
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
    paddingTop: 60,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  title: {
    ...Typography.headlineLgMobile,
    color: Colors.onSurface,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
  },
  options: {
    gap: Spacing.md,
  },
  goalCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  goalCardActive: {
    borderColor: Colors.secondary,
    borderWidth: 2,
    backgroundColor: 'rgba(71, 240, 246, 0.08)',
  },
  goalIcon: {
    fontSize: 28,
  },
  goalTextWrap: {
    flex: 1,
    gap: 2,
  },
  goalLabel: {
    ...Typography.labelLg,
    color: Colors.onSurface,
  },
  goalDesc: {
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
