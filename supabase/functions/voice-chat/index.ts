/**
 * Gemini Live API WebSocket proxy.
 *
 * The client opens a WS to this Edge Function, passing the Supabase JWT
 * as a query string (?token=...). On upgrade we verify the JWT, rate-limit,
 * then open an upstream WS to the Gemini Live endpoint and pipe both
 * directions. Audio frames flow as binary; control messages as JSON.
 *
 * Client → us → wss://generativelanguage.googleapis.com/...:streamGenerateContent
 */
import { createClient } from 'jsr:@supabase/supabase-js@2';
import { corsHeaders } from '../_shared/cors.ts';
import { checkRateLimit } from '../_shared/rate-limit.ts';

const GEMINI_KEY = Deno.env.get('GEMINI_API_KEY')!;
const GEMINI_LIVE_URL =
  'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=' +
  GEMINI_KEY;

async function verifyToken(token: string): Promise<string | null> {
  const client = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
  );
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) return null;
  return data.user.id;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const token = url.searchParams.get('token');
  if (!token) return new Response('missing token', { status: 401 });

  const userId = await verifyToken(token);
  if (!userId) return new Response('invalid token', { status: 401 });

  const allowed = await checkRateLimit(userId, 'voice-chat', 5);
  if (!allowed) return new Response('rate limit', { status: 429 });

  const targetLanguage = url.searchParams.get('lang') ?? 'es';

  const upgrade = Deno.upgradeWebSocket(req);
  const client = upgrade.socket;
  const upstream = new WebSocket(GEMINI_LIVE_URL);

  upstream.onopen = () => {
    // Send Gemini Live setup message
    upstream.send(JSON.stringify({
      setup: {
        model: 'models/gemini-3.1-flash-live',
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Aoede' } } },
        },
        systemInstruction: {
          parts: [{
            text: `You are Yoko, a friendly ${targetLanguage} language tutor. ` +
              `Speak slowly and naturally in ${targetLanguage}. Encourage the learner.`,
          }],
        },
      },
    }));
  };

  upstream.onmessage = (e) => {
    if (client.readyState === WebSocket.OPEN) client.send(e.data);
  };

  upstream.onerror = (e) => {
    console.error('upstream error', e);
    if (client.readyState === WebSocket.OPEN) client.close(1011, 'upstream error');
  };

  upstream.onclose = () => {
    if (client.readyState === WebSocket.OPEN) client.close();
  };

  client.onmessage = (e) => {
    if (upstream.readyState === WebSocket.OPEN) upstream.send(e.data);
  };

  client.onclose = () => {
    if (upstream.readyState === WebSocket.OPEN) upstream.close();
  };

  return upgrade.response;
});
