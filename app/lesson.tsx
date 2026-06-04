import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, Shadows, GlassEffects } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';

export default function LessonScreen() {
  const [recording, setRecording] = useState(false);

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={Colors.onSurface} />
        </Pressable>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: '40%' }]} />
        </View>
        <GlassPanel radius={Radii.full} style={styles.heartWrap}>
          <Ionicons name="heart" size={16} color={Colors.error} />
          <Text style={styles.heartText}>5</Text>
        </GlassPanel>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.instruction}>Translate this sentence</Text>
        
        {/* Yoko Bubble */}
        <View style={styles.yokoRow}>
          <YokoMascot size={80} animate={true} />
          <View style={styles.chatBubble}>
            <Text style={styles.chatText}>Nice to meet you!</Text>
            <View style={styles.bubbleArrow} />
          </View>
        </View>

        {/* Translation Area */}
        <View style={styles.translationArea}>
          <Text style={styles.translationHint}>Tap the microphone and speak</Text>
        </View>
      </View>

      {/* Bottom Area */}
      <View style={styles.bottomArea}>
        {/* Mic button */}
        <Pressable 
          style={[styles.micBtn, recording && styles.micBtnActive]} 
          onPressIn={() => setRecording(true)}
          onPressOut={() => setRecording(false)}
        >
          <Ionicons name="mic" size={32} color={Colors.white} />
        </Pressable>

        {/* Continue Button */}
        <LiquidButton
          title="Check"
          pill
          style={styles.checkBtn}
          onPress={() => router.push('/lesson-complete')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background, paddingTop: 60 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.margin,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    flex: 1,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.surfaceContainerHighest,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: Colors.secondary, borderRadius: 6 },
  heartWrap: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 6 },
  heartText: { ...Typography.labelLg, color: Colors.error },
  content: { flex: 1, paddingHorizontal: Spacing.margin },
  instruction: { ...Typography.headlineMd, color: Colors.onSurface, marginBottom: Spacing.xl },
  yokoRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.md, marginBottom: Spacing.xxl },
  chatBubble: {
    ...GlassEffects.panel,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    flex: 1,
    marginTop: 10,
    position: 'relative',
  },
  chatText: { ...Typography.bodyLg, color: Colors.onSurface },
  bubbleArrow: {
    position: 'absolute',
    left: -8,
    top: 20,
    width: 0,
    height: 0,
    borderTopWidth: 8,
    borderBottomWidth: 8,
    borderRightWidth: 8,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderRightColor: 'rgba(255,255,255,0.15)',
  },
  translationArea: {
    ...GlassEffects.panel,
    borderRadius: Radii.xl,
    height: 160,
    padding: Spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: Colors.outlineVariant,
  },
  translationHint: { ...Typography.bodyMd, color: Colors.onSurfaceVariant },
  bottomArea: {
    padding: Spacing.lg,
    paddingBottom: 40,
    alignItems: 'center',
    gap: Spacing.xl,
    backgroundColor: 'rgba(16,19,26,0.8)',
  },
  micBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.glow(Colors.primaryContainer, 20),
  },
  micBtnActive: {
    backgroundColor: Colors.secondaryContainer,
    transform: [{ scale: 1.1 }],
    ...Shadows.glow(Colors.secondaryContainer, 30),
  },
  checkBtn: { width: '100%' },
});
