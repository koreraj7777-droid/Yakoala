import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, Shadows } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { LinearGradient } from 'expo-linear-gradient';

const FEATURES = [
  'Unlimited hearts',
  'Ad-free experience',
  'Personalized practice',
  'Mastery Quizzes',
];

export default function PremiumScreen() {
  return (
    <View style={styles.root}>
      {/* Ambient background */}
      <LinearGradient
        colors={['rgba(255, 215, 0, 0.15)', 'transparent']}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={24} color={Colors.onSurface} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.iconWrap}>
          <Ionicons name="diamond" size={64} color="#FFD700" />
        </View>

        <Text style={styles.title}>Yokoala Plus</Text>
        <Text style={styles.subtitle}>Supercharge your learning.</Text>

        <View style={styles.featuresList}>
          {FEATURES.map((feat, i) => (
            <View key={i} style={styles.featureItem}>
              <View style={styles.checkWrap}>
                <Ionicons name="checkmark" size={16} color={Colors.background} />
              </View>
              <Text style={styles.featureText}>{feat}</Text>
            </View>
          ))}
        </View>

        <GlassPanel radius={Radii.xl} style={styles.planCard}>
          <View style={styles.planHeader}>
            <Text style={styles.planName}>12 Months</Text>
            <View style={styles.saveBadge}>
              <Text style={styles.saveText}>Save 40%</Text>
            </View>
          </View>
          <Text style={styles.planPrice}>$6.99 / mo</Text>
          <Text style={styles.planTotal}>Billed as $83.88 per year</Text>
        </GlassPanel>

      </ScrollView>

      <View style={styles.bottomArea}>
        <LiquidButton
          title="Start 14-Day Free Trial"
          pill
          style={{ backgroundColor: '#FFD700' }}
          textStyle={{ color: Colors.background, fontFamily: 'NunitoSans_800ExtraBold' }}
          onPress={() => router.back()}
        />
        <Text style={styles.termsText}>
          Cancel anytime in Subscriptions.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background, paddingTop: 60 },
  header: { alignItems: 'flex-end', paddingHorizontal: Spacing.margin, marginBottom: Spacing.lg },
  closeBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  container: { paddingHorizontal: Spacing.margin, alignItems: 'center', paddingBottom: 120 },
  iconWrap: { ...Shadows.glow('#FFD700', 30), marginBottom: Spacing.md },
  title: { ...Typography.headlineXlMobile, color: '#FFD700', marginBottom: Spacing.xs },
  subtitle: { ...Typography.bodyLg, color: Colors.onSurfaceVariant, marginBottom: Spacing.xxl },
  featuresList: { width: '100%', gap: Spacing.md, marginBottom: Spacing.xxl },
  featureItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  checkWrap: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#FFD700', alignItems: 'center', justifyContent: 'center' },
  featureText: { ...Typography.bodyLg, color: Colors.onSurface },
  planCard: { width: '100%', padding: Spacing.lg, borderColor: '#FFD700', borderWidth: 2, backgroundColor: 'rgba(255, 215, 0, 0.05)' },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  planName: { ...Typography.headlineMd, color: Colors.onSurface },
  saveBadge: { backgroundColor: '#FFD700', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  saveText: { ...Typography.labelSm, color: Colors.background },
  planPrice: { ...Typography.headlineLg, color: '#FFD700', marginBottom: Spacing.xs },
  planTotal: { ...Typography.labelSm, color: Colors.onSurfaceVariant },
  bottomArea: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: Spacing.lg, backgroundColor: 'rgba(16,19,26,0.85)', gap: Spacing.md },
  termsText: { ...Typography.labelSm, color: Colors.onSurfaceVariant, textAlign: 'center' },
});
