import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';

/**
 * Enhanced Welcome Screen — matching the Stitch "Enhanced Welcome Screen".
 *
 * Liquid gradient background, Yokoala mascot with gentle bounce,
 * headline "Learn a language with a friend", glass action bar at bottom.
 */
export default function WelcomeScreen() {
  return (
    <View style={styles.root}>
      {/* Ambient background gradient */}
      <LinearGradient
        colors={[
          'rgba(0, 211, 217, 0.15)',
          'transparent',
          'rgba(148, 125, 255, 0.15)',
        ]}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* Floating ambient particles */}
      <View style={styles.particleContainer} pointerEvents="none">
        <View style={[styles.particle, styles.particleCyan]} />
        <View style={[styles.particle, styles.particleAmethyst]} />
      </View>

      {/* Main content */}
      <View style={styles.content}>
        {/* Mascot */}
        <YokoMascot size={220} />

        {/* Typography */}
        <View style={styles.textBlock}>
          <Text style={styles.headline}>
            Learn a language{'\n'}with a friend.
          </Text>
          <Text style={styles.subtitle}>
            Calm, daily practice — guided by Yoko.
          </Text>
        </View>
      </View>

      {/* Bottom action bar */}
      <View style={styles.actionBar}>
        <GlassPanel variant="nav" radius={Radii.xxl} style={styles.actionPanel}>
          <LiquidButton
            title="Begin learning"
            pill
            iconRight={
              <Ionicons name="arrow-forward" size={18} color={Colors.white} />
            }
            onPress={() => router.push('/language-select')}
          />
          <LiquidButton
            title="I already have an account"
            variant="ghost"
            onPress={() => router.push('/sign-in')}
          />
        </GlassPanel>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  particleContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  particle: {
    position: 'absolute',
    borderRadius: 9999,
    opacity: 0.2,
  },
  particleCyan: {
    top: '25%',
    left: '20%',
    width: 128,
    height: 128,
    backgroundColor: Colors.secondary,
  },
  particleAmethyst: {
    bottom: '30%',
    right: '15%',
    width: 160,
    height: 160,
    backgroundColor: Colors.tertiaryContainer,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: 120,
    gap: 48,
  },
  textBlock: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  headline: {
    ...Typography.headlineXlMobile,
    color: Colors.white,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.bodyMd,
    color: Colors.white60,
    textAlign: 'center',
    maxWidth: 280,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
  },
  actionPanel: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
});
