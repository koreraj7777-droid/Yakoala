/**
 * Google Cloud TTS fallback edge function.
 * Used when Gemini Live latency / quota is unavailable.
 *
 * Requires GOOGLE_TTS_API_KEY (separate from Gemini key) set via:
 *   supabase secrets set GOOGLE_TTS_API_KEY=...
 */
import { corsHeaders } from '../_shared/cors.ts';
import { requireUser, verifyAppCheck } from '../_shared/auth.ts';
import { checkRateLimit } from '../_shared/rate-limit.ts';

const TTS_KEY = Deno.env.get('GOOGLE_TTS_API_KEY');

const VOICE_BY_LANG: Record<string, { languageCode: string; name: string }> = {
  en: { languageCode: 'en-US', name: 'en-US-Neural2-F' },
  es: { languageCode: 'es-ES', name: 'es-ES-Neural2-A' },
  fr: { languageCode: 'fr-FR', name: 'fr-FR-Neural2-A' },
  de: { languageCode: 'de-DE', name: 'de-DE-Neural2-A' },
  ja: { languageCode: 'ja-JP', name: 'ja-JP-Neural2-B' },
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (!TTS_KEY) {
    return new Response(JSON.stringify({ error: 'tts not configured' }), {
      status: 503,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    await verifyAppCheck(req);
    const user = await requireUser(req);

    const allowed = await checkRateLimit(user.id, 'tts', 60);
    if (!allowed) {
      return new Response(JSON.stringify({ error: 'rate limit' }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { text, lang } = await req.json();
    if (typeof text !== 'string' || !text.trim() || text.length > 800) {
      return new Response(JSON.stringify({ error: 'invalid text' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const voice = VOICE_BY_LANG[lang] ?? VOICE_BY_LANG.en;
    const res = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${TTS_KEY}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          input: { text },
          voice,
          audioConfig: { audioEncoding: 'MP3' },
        }),
      },
    );
    if (!res.ok) {
      const errText = await res.text();
      return new Response(JSON.stringify({ error: errText }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const data = await res.json();
    return new Response(JSON.stringify({ audioContent: data.audioContent }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    if (err instanceof Response) return err;
    console.error('tts error', err);
    return new Response(JSON.stringify({ error: 'internal error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
