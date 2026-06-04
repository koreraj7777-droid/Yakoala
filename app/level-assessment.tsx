import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';

const QUESTIONS = [
  {
    q: 'How do you say "Hello" in Spanish?',
    options: ['Adiós', 'Hola', 'Gracias', 'Bueno'],
    correct: 1,
  },
  {
    q: 'What does "Merci" mean in French?',
    options: ['Hello', 'Goodbye', 'Thank you', 'Please'],
    correct: 2,
  },
  {
    q: 'Choose the correct translation of "Good morning"',
    options: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hasta luego'],
    correct: 1,
  },
];

export default function LevelAssessmentScreen() {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const question = QUESTIONS[currentQ];
  const progress = ((currentQ + 1) / QUESTIONS.length) * 100;

  const handleNext = () => {
    if (selectedAnswer === question.correct) {
      setScore((s) => s + 1);
    }

    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelectedAnswer(null);
    } else {
      router.push({
        pathname: '/assessment-result',
        params: { score: String(score + (selectedAnswer === question.correct ? 1 : 0)), total: String(QUESTIONS.length) },
      });
    }
  };

  return (
    <View style={styles.root}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="close" size={24} color={Colors.onSurface} />
        </Pressable>

        {/* Progress bar */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <Text style={styles.counter}>
          {currentQ + 1}/{QUESTIONS.length}
        </Text>
      </View>

      {/* Question */}
      <Text style={styles.question}>{question.q}</Text>

      {/* Options */}
      <View style={styles.options}>
        {question.options.map((opt, i) => {
          const selected = selectedAnswer === i;
          return (
            <Pressable key={i} onPress={() => setSelectedAnswer(i)}>
              <GlassPanel
                radius={Radii.xl}
                style={[styles.optionCard, selected && styles.optionSelected]}
              >
                <View style={[styles.optionBullet, selected && styles.optionBulletActive]}>
                  <Text style={styles.optionLetter}>
                    {String.fromCharCode(65 + i)}
                  </Text>
                </View>
                <Text style={[styles.optionText, selected && styles.optionTextActive]}>
                  {opt}
                </Text>
              </GlassPanel>
            </Pressable>
          );
        })}
      </View>

      {/* Bottom CTA */}
      <View style={styles.bottomCta}>
        <LiquidButton
          title={currentQ < QUESTIONS.length - 1 ? 'Next' : 'See Results'}
          pill
          disabled={selectedAnswer === null}
          onPress={handleNext}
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
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.surfaceContainerHighest,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.secondary,
  },
  counter: {
    ...Typography.labelSm,
    color: Colors.onSurfaceVariant,
  },
  question: {
    ...Typography.headlineMd,
    color: Colors.onSurface,
    marginBottom: Spacing.xl,
  },
  options: {
    gap: Spacing.md,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  optionSelected: {
    borderColor: Colors.primary,
    borderWidth: 2,
    backgroundColor: 'rgba(49, 146, 252, 0.10)',
  },
  optionBullet: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionBulletActive: {
    backgroundColor: Colors.primaryContainer,
  },
  optionLetter: {
    ...Typography.labelLg,
    color: Colors.onSurface,
  },
  optionText: {
    ...Typography.bodyLg,
    color: Colors.onSurface,
    flex: 1,
  },
  optionTextActive: {
    color: Colors.primary,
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
