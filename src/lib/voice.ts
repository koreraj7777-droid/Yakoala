import { supabase } from '@/lib/supabase';

export interface VoiceSession {
  ws: WebSocket;
  close: () => void;
}

/**
 * Open a WebSocket to the `voice-chat` Edge Function which proxies to
 * Gemini Live. The caller is responsible for streaming PCM16 audio chunks
 * up via `ws.send(buffer)` and decoding `audioContent` from received JSON
 * frames.
 *
 * Frame format (per Gemini Live spec):
 *   { serverContent: { modelTurn: { parts: [{ inlineData: { mimeType, data } }] } } }
 */
export async function openVoiceSession(targetLanguage: string): Promise<VoiceSession> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new Error('not authenticated');

  const url = process.env.EXPO_PUBLIC_SUPABASE_URL!.replace('https://', 'wss://');
  const wsUrl = `${url}/functions/v1/voice-chat?token=${encodeURIComponent(token)}&lang=${encodeURIComponent(targetLanguage)}`;

  const ws = new WebSocket(wsUrl);
  return {
    ws,
    close: () => {
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
    },
  };
}

export interface TTSResult {
  audioContent: string;
}

/**
 * Fallback TTS via Google Cloud TTS edge function. Returns base64 MP3.
 */
export async function synthesizeSpeech(text: string, lang: string): Promise<string> {
  const { data, error } = await supabase.functions.invoke<TTSResult>('tts', {
    body: { text, lang },
  });
  if (error) throw error;
  if (!data?.audioContent) throw new Error('Empty TTS response');
  return data.audioContent;
}
