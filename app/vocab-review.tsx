import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, GlassEffects } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';

export default function VocabReviewScreen() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={Colors.onSurface} />
        </Pressable>
        <Text style={styles.headerTitle}>Vocabulary Review</Text>
        <View style={styles.closeBtn} /> {/* Spacer */}
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Pressable style={styles.cardContainer} onPress={() => setIsFlipped(!isFlipped)}>
          <GlassPanel radius={Radii.xxl} style={styles.flashcard}>
            {isFlipped ? (
              <View style={styles.cardInner}>
                <Text style={styles.cardTranslation}>Apple</Text>
                <Text style={styles.cardContext}>"La manzana es roja."</Text>
              </View>
            ) : (
              <View style={styles.cardInner}>
                <Text style={styles.cardWord}>Manzana</Text>
                <Ionicons name="volume-high" size={24} color={Colors.primary} style={styles.audioIcon} />
                <Text style={styles.cardHint}>Tap to flip</Text>
              </View>
            )}
          </GlassPanel>
        </Pressable>
      </View>

      {/* Bottom Area - Shows rating buttons if flipped, else hidden */}
      <View style={styles.bottomArea}>
        {isFlipped ? (
          <>
            <Text style={styles.ratingPrompt}>How well did you know this?</Text>
            <View style={styles.ratingRow}>
              <LiquidButton
                title="Hard"
                variant="secondary"
                style={[styles.ratingBtn, { borderColor: Colors.error }]}
                textStyle={{ color: Colors.error }}
                onPress={() => setIsFlipped(false)}
              />
              <LiquidButton
                title="Good"
                variant="secondary"
                style={[styles.ratingBtn, { borderColor: Colors.primary }]}
                textStyle={{ color: Colors.primary }}
                onPress={() => setIsFlipped(false)}
              />
              <LiquidButton
                title="Easy"
                variant="secondary"
                style={[styles.ratingBtn, { borderColor: Colors.secondary }]}
                textStyle={{ color: Colors.secondary }}
                onPress={() => setIsFlipped(false)}
              />
            </View>
          </>
        ) : (
          <LiquidButton
            title="Show Answer"
            pill
            onPress={() => setIsFlipped(true)}
          />
        )}
      </View>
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
    marginBottom: Spacing.xl,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { ...Typography.headlineMd, color: Colors.onSurface },
  content: { flex: 1, paddingHorizontal: Spacing.margin, justifyContent: 'center' },
  cardContainer: {
    flex: 0.8,
  },
  flashcard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  cardInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardWord: { ...Typography.headlineXl, color: Colors.onSurface, marginBottom: Spacing.lg },
  audioIcon: { marginBottom: Spacing.xxl },
  cardHint: { ...Typography.labelSm, color: Colors.onSurfaceVariant, position: 'absolute', bottom: -100 },
  cardTranslation: { ...Typography.headlineLg, color: Colors.primary, marginBottom: Spacing.lg },
  cardContext: { ...Typography.bodyLg, color: Colors.onSurfaceVariant, fontStyle: 'italic', textAlign: 'center' },
  bottomArea: {
    padding: Spacing.lg,
    paddingBottom: 40,
    backgroundColor: 'rgba(16,19,26,0.8)',
    gap: Spacing.md,
  },
  ratingPrompt: { ...Typography.labelLg, color: Colors.onSurface, textAlign: 'center' },
  ratingRow: { flexDirection: 'row', gap: Spacing.sm },
  ratingBtn: { flex: 1, paddingVertical: 12 },
});
