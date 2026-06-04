import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, Shadows } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { ProgressNode } from '@/components/ProgressNode';

const MASCOT_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB7SBwFObm_KgMknr6xsIwJ5ny7C2m5f4_89PmY7H344eRTA_A8nLYFkTztkpjmWw7ESCEvFlWCpNmceRGJnsvLMox1xTGNDfZNHfZXfWOGjrTMTx5panF6e5IxjIbRHrzIVoZ_VMlGKNhy8m6oBvTzMCB36wG4ZIzj26_J6-IgCOdiU_yQYD1RaXlJzsmbDf_i2aBrZbJnOVvFI8qsvukFgdrKcY5f3uNqoFZ-9GKpa03E91pMM2DezPDxmanHpjTs-LDX6Hf3Bpo';

/**
 * Home Dashboard — matches the Stitch "Dynamic Home Dashboard".
 * Header with streak/XP/goal ring, greeting, learning-path nodes, and CTA.
 */
export default function HomeScreen() {
  return (
    <View style={styles.root}>
      {/* Ambient blobs */}
      <View style={styles.blobContainer} pointerEvents="none">
        <View style={[styles.blob, styles.blob1]} />
        <View style={[styles.blob, styles.blob2]} />
        <View style={[styles.blob, styles.blob3]} />
      </View>

      {/* Sticky header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <GlassPanel radius={Radii.full} style={styles.avatarWrap}>
            <Image
              source={{ uri: MASCOT_URL }}
              style={styles.avatar}
              contentFit="cover"
            />
          </GlassPanel>
          <Text style={styles.brandName}>Yoko Learning</Text>
        </View>

        <View style={styles.headerRight}>
          {/* Streak */}
          <GlassPanel radius={Radii.full} style={styles.statPill}>
            <Ionicons name="flame" size={16} color="#FF8A00" />
            <Text style={styles.statText}>3</Text>
          </GlassPanel>
          {/* XP */}
          <GlassPanel radius={Radii.full} style={styles.statPill}>
            <Ionicons name="star" size={16} color={Colors.tertiary} />
            <Text style={styles.statText}>1,240 XP</Text>
          </GlassPanel>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetText}>Hi Alex 👋</Text>
          <View style={styles.progressLine}>
            <View style={styles.progressDot} />
            <Text style={styles.progressText}>12 of 20 min today</Text>
          </View>
        </View>

        {/* Learning path */}
        <View style={styles.pathContainer}>
          <ProgressNode state="completed" offset={0} />
          <View style={styles.pathConnector} />
          <ProgressNode state="completed" offset={1} />
          <View style={styles.pathConnector} />
          <ProgressNode state="completed" offset={-1} />
          <View style={styles.pathConnector} />
          <ProgressNode
            state="active"
            label="Lesson 4 · Greeting Friends"
            offset={0}
          />
          <View style={styles.pathConnectorLocked} />
          <ProgressNode state="locked" offset={1} />
          <View style={styles.pathConnectorLocked} />
          <ProgressNode state="locked" offset={-1} />
        </View>
      </ScrollView>

      {/* Floating CTA */}
      <View style={styles.floatingCta}>
        <LiquidButton
          title="Continue"
          pill
          iconRight={
            <Ionicons name="arrow-forward" size={18} color={Colors.white} />
          }
          onPress={() => router.push('/lesson')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  // ── Ambient blobs ──
  blobContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    borderRadius: 9999,
    opacity: 0.12,
  },
  blob1: {
    width: 300,
    height: 300,
    backgroundColor: Colors.primaryContainer,
    top: '10%',
    left: -100,
  },
  blob2: {
    width: 250,
    height: 250,
    backgroundColor: Colors.tertiaryContainer,
    bottom: '20%',
    right: -50,
  },
  blob3: {
    width: 280,
    height: 280,
    backgroundColor: Colors.secondary,
    top: '40%',
    left: '30%',
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: Spacing.margin,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.white10,
    backgroundColor: 'rgba(16, 19, 26, 0.60)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatarWrap: {
    width: 40,
    height: 40,
    overflow: 'hidden',
  },
  avatar: {
    width: 40,
    height: 40,
  },
  brandName: {
    ...Typography.headlineMd,
    color: Colors.primary,
    fontSize: 18,
  },
  headerRight: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 4,
  },
  statText: {
    ...Typography.labelSm,
    color: Colors.onSurface,
    fontFamily: 'NunitoSans_700Bold',
  },

  // ── Content ──
  scrollContent: {
    paddingHorizontal: Spacing.margin,
    paddingTop: Spacing.xl,
    paddingBottom: 180,
  },
  greeting: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  greetText: {
    ...Typography.headlineXlMobile,
    color: Colors.onSurface,
    marginBottom: Spacing.xs,
  },
  progressLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
    ...Shadows.glow(Colors.secondary, 8),
  },
  progressText: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
  },

  // ── Path ──
  pathContainer: {
    alignItems: 'center',
    gap: 0,
    paddingVertical: Spacing.lg,
  },
  pathConnector: {
    width: 3,
    height: 48,
    backgroundColor: Colors.secondary,
    borderRadius: 2,
    opacity: 0.5,
  },
  pathConnectorLocked: {
    width: 3,
    height: 48,
    backgroundColor: Colors.white10,
    borderRadius: 2,
  },

  // ── Floating CTA ──
  floatingCta: {
    position: 'absolute',
    bottom: 100,
    left: Spacing.margin,
    right: Spacing.margin,
  },
});
