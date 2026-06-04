import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Switch } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';

export default function SettingsScreen() {
  const [soundEffects, setSoundEffects] = useState(true);
  const [darkTheme, setDarkTheme] = useState(true);

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Account Section */}
        <Text style={styles.sectionTitle}>Account</Text>
        <GlassPanel radius={Radii.xl} style={styles.group}>
          <Pressable style={[styles.row, styles.rowBorder]}>
            <Text style={styles.rowLabel}>Email</Text>
            <Text style={styles.rowValue}>alex@example.com</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.outline} />
          </Pressable>
          <Pressable style={styles.row}>
            <Text style={styles.rowLabel}>Password</Text>
            <Text style={styles.rowValue}>********</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.outline} />
          </Pressable>
        </GlassPanel>

        {/* Preferences Section */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <GlassPanel radius={Radii.xl} style={styles.group}>
          <View style={[styles.row, styles.rowBorder]}>
            <Text style={styles.rowLabel}>Sound Effects</Text>
            <Switch
              value={soundEffects}
              onValueChange={setSoundEffects}
              trackColor={{ false: Colors.surfaceContainerHigh, true: Colors.secondaryContainer }}
              thumbColor={soundEffects ? Colors.secondary : Colors.outline}
            />
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Dark Theme</Text>
            <Switch
              value={darkTheme}
              onValueChange={setDarkTheme}
              trackColor={{ false: Colors.surfaceContainerHigh, true: Colors.secondaryContainer }}
              thumbColor={darkTheme ? Colors.secondary : Colors.outline}
            />
          </View>
        </GlassPanel>

        {/* Danger Zone */}
        <Text style={styles.sectionTitle}>Danger Zone</Text>
        <GlassPanel radius={Radii.xl} style={styles.group}>
          <Pressable style={styles.row}>
            <Text style={[styles.rowLabel, { color: Colors.error }]}>Delete Account</Text>
          </Pressable>
        </GlassPanel>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background, paddingTop: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.margin,
    marginBottom: Spacing.lg,
  },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { ...Typography.headlineMd, color: Colors.onSurface },
  container: { paddingHorizontal: Spacing.margin, paddingBottom: 60 },
  sectionTitle: { ...Typography.labelLg, color: Colors.onSurfaceVariant, marginBottom: Spacing.sm, marginTop: Spacing.xl },
  group: { padding: 0, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    minHeight: 60,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.outlineVariant,
  },
  rowLabel: { ...Typography.bodyLg, color: Colors.onSurface, flex: 1 },
  rowValue: { ...Typography.bodyMd, color: Colors.onSurfaceVariant, marginRight: Spacing.sm },
});
