import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Image } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';

const TUTORS = [
  { id: '1', name: 'Sofia', language: 'Spanish', style: 'Casual & Friendly', avatar: 'https://i.pravatar.cc/150?u=sofia' },
  { id: '2', name: 'Jean', language: 'French', style: 'Strict Grammar', avatar: 'https://i.pravatar.cc/150?u=jean' },
  { id: '3', name: 'Kenji', language: 'Japanese', style: 'Business Focus', avatar: 'https://i.pravatar.cc/150?u=kenji' },
];

export default function TutorSelectScreen() {
  const [selected, setSelected] = useState(TUTORS[0].id);

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Select a Tutor</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.subtitle}>Choose an AI tutor to practice speaking with.</Text>

        <View style={styles.list}>
          {TUTORS.map((t) => {
            const isActive = selected === t.id;
            return (
              <Pressable key={t.id} onPress={() => setSelected(t.id)}>
                <GlassPanel
                  radius={Radii.xl}
                  style={[styles.tutorCard, isActive && styles.tutorCardActive]}
                >
                  <Image source={{ uri: t.avatar }} style={styles.avatar} />
                  <View style={styles.info}>
                    <Text style={styles.name}>{t.name}</Text>
                    <Text style={styles.desc}>{t.language} · {t.style}</Text>
                  </View>
                  <View style={[styles.radio, isActive && styles.radioActive]}>
                    {isActive && <View style={styles.radioInner} />}
                  </View>
                </GlassPanel>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.bottomArea}>
        <LiquidButton
          title="Start Conversation"
          pill
          onPress={() => router.push('/voice')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background, paddingTop: 60 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.margin, marginBottom: Spacing.md },
  backBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { ...Typography.headlineMd, color: Colors.onSurface },
  container: { paddingHorizontal: Spacing.margin, paddingBottom: 100 },
  subtitle: { ...Typography.bodyLg, color: Colors.onSurfaceVariant, marginBottom: Spacing.xl },
  list: { gap: Spacing.md },
  tutorCard: { flexDirection: 'row', alignItems: 'center', padding: Spacing.lg, gap: Spacing.md },
  tutorCardActive: { borderColor: Colors.primary, borderWidth: 2, backgroundColor: 'rgba(49, 146, 252, 0.1)' },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  info: { flex: 1 },
  name: { ...Typography.headlineMd, color: Colors.onSurface },
  desc: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: Colors.outline, alignItems: 'center', justifyContent: 'center' },
  radioActive: { borderColor: Colors.primary },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.primary },
  bottomArea: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: 'rgba(16,19,26,0.9)' },
});
