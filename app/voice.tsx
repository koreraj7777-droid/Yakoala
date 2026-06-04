import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { GlassPanel } from '@/components/GlassPanel';
import { Colors, Spacing, Typography, Radii } from '@/constants/theme';
import { openVoiceSession, type VoiceSession } from '@/lib/voice';
import { useAppStore } from '@/store/useAppStore';

type State = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';

/**
 * Gemini Live voice tutor.
 *
 * Mic capture + audio playback require `expo-av`:
 *   npx expo install expo-av
 *
 * When installed, replace the TODOs with:
 *   - Audio.Recording streaming PCM16 to session.ws via small chunks
 *   - Audio.Sound playing base64 chunks received from session.ws
 */
export default function Voice() {
  const { tutor } = useLocalSearchParams<{ tutor?: string }>();
  const targetLanguage = useAppStore((s) => s.targetLanguage);
  const sessionRef = useRef<VoiceSession | null>(null);
  const [state, setState] = useState<State>('idle');
  const [transcript, setTranscript] = useState('');

  useEffect(() => {
    return () => {
      sessionRef.current?.close();
    };
  }, []);

  const start = async () => {
    try {
      setState('connecting');
      const session = await openVoiceSession(targetLanguage);
      sessionRef.current = session;

      session.ws.onopen = () => setState('listening');
      session.ws.onerror = () => {
        setState('error');
        Alert.alert('Voice error', 'Connection failed.');
      };
      session.ws.onclose = () => setState('idle');
      session.ws.onmessage = (event) => {
        try {
          const frame = JSON.parse(typeof event.data === 'string' ? event.data : '{}');
          const part = frame?.serverContent?.modelTurn?.parts?.[0];
          if (part?.text) setTranscript((t) => t + part.text);
          if (part?.inlineData?.data) {
            setState('speaking');
            // TODO(expo-av): decode base64 PCM and play via Audio.Sound
          }
        } catch {
          /* binary audio frame — handle when expo-av wired */
        }
      };
    } catch (err: any) {
      setState('error');
      Alert.alert('Voice error', err?.message ?? 'unknown');
    }
  };

  const stop = () => {
    sessionRef.current?.close();
    sessionRef.current = null;
    setState('idle');
  };

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={Colors.onSurface} />
        </Pressable>

        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <View style={[styles.orb, state === 'listening' && styles.orbListening, state === 'speaking' && styles.orbSpeaking]} />

          <Text style={[Typography.headlineMd, { color: Colors.onSurface, marginTop: Spacing.lg }]}>
            {tutor ?? 'Yoko'}
          </Text>
          <Text style={[Typography.bodyMd, { color: Colors.onSurfaceVariant, marginTop: Spacing.xs }]}>
            {state === 'idle' && 'Tap to start'}
            {state === 'connecting' && 'Connecting…'}
            {state === 'listening' && 'Listening…'}
            {state === 'speaking' && 'Speaking…'}
            {state === 'error' && 'Try again'}
          </Text>

          {transcript ? (
            <GlassPanel variant="elevated" style={styles.transcript}>
              <Text style={[Typography.bodyMd, { color: Colors.onSurface }]}>{transcript}</Text>
            </GlassPanel>
          ) : null}
        </View>

        <Pressable
          onPress={state === 'idle' ? start : stop}
          style={({ pressed }) => [styles.mic, pressed && { opacity: 0.85 }]}
        >
          <Ionicons
            name={state === 'idle' ? 'mic' : 'stop'}
            size={32}
            color={Colors.white}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  container: { flex: 1, padding: Spacing.lg },
  back: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  orb: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(49, 146, 252, 0.20)',
    borderWidth: 2,
    borderColor: Colors.white15,
  },
  orbListening: { borderColor: Colors.secondary, backgroundColor: 'rgba(71, 240, 246, 0.25)' },
  orbSpeaking: { borderColor: Colors.tertiary, backgroundColor: 'rgba(148, 125, 255, 0.25)' },
  transcript: { padding: Spacing.lg, marginTop: Spacing.lg, maxWidth: '90%' },
  mic: {
    alignSelf: 'center',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.brandBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
});
