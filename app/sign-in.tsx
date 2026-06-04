import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, Radii, GlassEffects } from '@/constants/theme';
import { GlassPanel } from '@/components/GlassPanel';
import { LiquidButton } from '@/components/LiquidButton';
import { YokoMascot } from '@/components/YokoMascot';
import { supabase } from '@/lib/supabase';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(true);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing fields', 'Enter email and password.');
      return;
    }
    setBusy(true);
    const { error } = isSignUp
      ? await supabase.auth.signUp({ email: email.trim(), password })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) {
      Alert.alert('Sign in failed', error.message);
      return;
    }
    router.replace(isSignUp ? '/level-assessment' : '/(tabs)');
  };

  const oauth = async (provider: 'apple' | 'google') => {
    setBusy(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: 'yakoala://auth-callback' },
    });
    setBusy(false);
    if (error) Alert.alert('Sign in failed', error.message);
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={Colors.onSurface} />
        </Pressable>
      </View>

      {/* Mascot */}
      <YokoMascot size={100} />

      {/* Title */}
      <Text style={styles.title}>
        {isSignUp ? 'Create your account' : 'Welcome back'}
      </Text>
      <Text style={styles.subtitle}>
        {isSignUp
          ? 'Start your learning journey with Yoko'
          : 'Sign in to continue learning'}
      </Text>

      {/* Form */}
      <View style={styles.form}>
        <GlassPanel radius={Radii.xl} style={styles.inputWrap}>
          <Ionicons name="mail-outline" size={20} color={Colors.outline} />
          <TextInput
            style={styles.input}
            placeholder="Email address"
            placeholderTextColor={Colors.outline}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </GlassPanel>

        <GlassPanel radius={Radii.xl} style={styles.inputWrap}>
          <Ionicons name="lock-closed-outline" size={20} color={Colors.outline} />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={Colors.outline}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </GlassPanel>

        <LiquidButton
          title={busy ? '…' : isSignUp ? 'Create Account' : 'Sign In'}
          pill
          onPress={submit}
        />

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Social buttons */}
        <LiquidButton
          title="Continue with Apple"
          variant="secondary"
          pill
          icon={<Ionicons name="logo-apple" size={20} color={Colors.primary} />}
          onPress={() => oauth('apple')}
        />
        <LiquidButton
          title="Continue with Google"
          variant="secondary"
          pill
          icon={<Ionicons name="logo-google" size={20} color={Colors.primary} />}
          onPress={() => oauth('google')}
        />
      </View>

      {/* Toggle sign in / sign up */}
      <Pressable
        style={styles.toggleWrap}
        onPress={() => setIsSignUp((v) => !v)}
      >
        <Text style={styles.toggleText}>
          {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
          <Text style={styles.toggleLink}>
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </Text>
        </Text>
      </Pressable>
    </KeyboardAvoidingView>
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
    marginBottom: Spacing.md,
  },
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
  form: {
    gap: Spacing.md,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.bodyMd,
    color: Colors.onSurface,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.outlineVariant,
  },
  dividerText: {
    ...Typography.labelSm,
    color: Colors.outline,
  },
  toggleWrap: {
    marginTop: Spacing.xl,
    alignItems: 'center',
  },
  toggleText: {
    ...Typography.bodyMd,
    color: Colors.onSurfaceVariant,
  },
  toggleLink: {
    color: Colors.primary,
    fontFamily: 'NunitoSans_700Bold',
  },
});
