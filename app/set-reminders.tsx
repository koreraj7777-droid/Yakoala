import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Switch } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIMES = ['Morning', 'Afternoon', 'Evening'];

export default function SetRemindersScreen() {
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [selectedDays, setSelectedDays] = useState(new Set(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']));
  const [selectedTime, setSelectedTime] = useState('Morning');

  const toggleDay = (day: string) => {
    setSelectedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
        </Pressable>
      </View>

      <YokoMascot size={100} />

      <Text style={styles.title}>Set reminders</Text>
      <Text style={styles.subtitle}>
        Daily reminders help you build a learning habit
      </Text>

      {/* Enable toggle */}
      <GlassPanel radius={Radii.xl} style={styles.toggleRow}>
        <View style={styles.toggleTextWrap}>
          <Ionicons name="notifications-outline" size={22} color={Colors.secondary} />
          <Text style={styles.toggleLabel}>Daily reminders</Text>
        </View>
        <Switch
          value={remindersEnabled}
          onValueChange={setRemindersEnabled}
          trackColor={{ false: Colors.surfaceContainerHigh, true: Colors.secondaryContainer }}
          thumbColor={remindersEnabled ? Colors.secondary : Colors.outline}
        />
      </GlassPanel>

      {remindersEnabled && (
        <>
          {/* Day selector */}
          <Text style={styles.sectionLabel}>Which days?</Text>
          <View style={styles.daysRow}>
            {DAYS.map((d) => {
              const active = selectedDays.has(d);
              return (
                <Pressable
                  key={d}
                  onPress={() => toggleDay(d)}
                  style={[styles.dayChip, active && styles.dayChipActive]}
                >
                  <Text style={[styles.dayText, active && styles.dayTextActive]}>
                    {d}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Time selector */}
          <Text style={styles.sectionLabel}>Preferred time</Text>
          <View style={styles.timeRow}>
            {TIMES.map((t) => {
              const active = selectedTime === t;
              return (
                <Pressable key={t} onPress={() => setSelectedTime(t)}>
                  <GlassPanel
                    radius={Radii.xl}
                    style={[styles.timeCard, active && styles.timeCardActive]}
                  >
                    <Ionicons
                      name={
                        t === 'Morning'
                          ? 'sunny-outline'
                          : t === 'Afternoon'
                          ? 'partly-sunny-outline'
                          : 'moon-outline'
                      }
                      size={24}
                      color={active ? Colors.secondary : Colors.outline}
                    />
                    <Text style={[styles.timeText, active && styles.timeTextActive]}>
                      {t}
                    </Text>
                  </GlassPanel>
                </Pressable>
              );
            })}
          </View>
        </>
      )}

      {/* Bottom CTA */}
      <View style={styles.bottomCta}>
        <LiquidButton
          title="Continue"
          pill
          onPress={() => router.replace('/(tabs)')}
        />
        <LiquidButton
          title="Skip for now"
          variant="ghost"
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
    paddingTop: 60,
  },
  header: { marginBottom: Spacing.md },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...Typography.headlineLgMobile,
    color: Colors.onSurface,
    textAlign: 'center',
    marginTop: Spacing.lg,
  },
  subtitle: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  toggleTextWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  toggleLabel: {
    ...Typography.labelLg,
    color: Colors.onSurface,
  },
  sectionLabel: {
    ...Typography.labelLg,
    color: Colors.onSurfaceVariant,
    marginBottom: Spacing.sm,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  dayChip: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceContainerHigh,
  },
  dayChipActive: {
    backgroundColor: Colors.primaryContainer,
  },
  dayText: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  dayTextActive: {
    color: Colors.white,
  },
  timeRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  timeCard: {
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    minWidth: 90,
  },
  timeCardActive: {
    borderColor: Colors.secondary,
    borderWidth: 2,
    backgroundColor: 'rgba(71, 240, 246, 0.08)',
  },
  timeText: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  timeTextActive: {
    color: Colors.secondary,
  },
  bottomCta: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    backgroundColor: 'rgba(16, 19, 26, 0.80)',
    gap: Spacing.sm,
  },
});
