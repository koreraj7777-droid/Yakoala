import { GoogleGenAI } from 'npm:@google/genai';
import { corsHeaders } from '../_shared/cors.ts';
import { requireUser, verifyAppCheck } from '../_shared/auth.ts';
import { checkRateLimit } from '../_shared/rate-limit.ts';

const ai = new GoogleGenAI({ apiKey: Deno.env.get('GEMINI_API_KEY')! });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    await verifyAppCheck(req);
    const user = await requireUser(req);

    const allowed = await checkRateLimit(user.id, 'grammar-check', 60);
    if (!allowed) {
      return new Response(JSON.stringify({ error: 'rate limit exceeded' }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { text, targetLanguage } = await req.json();
    if (typeof text !== 'string' || !text.trim() || text.length > 1000) {
      return new Response(JSON.stringify({ error: 'invalid text' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const prompt = `Correct grammar in this ${targetLanguage} sentence. ` +
      `Return JSON: {"corrected": "...", "errors":[{"wrong":"...","right":"...","why":"..."}]}\n\n${text}`;

    const res = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: prompt,
      config: { responseMimeType: 'application/json' },
    });

    return new Response(res.text, {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    if (err instanceof Response) return err;
    console.error('grammar-check error', err);
    return new Response(JSON.stringify({ error: 'internal error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
