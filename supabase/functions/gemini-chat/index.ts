import { GoogleGenAI } from 'npm:@google/genai';
import { corsHeaders } from '../_shared/cors.ts';
import { requireUser, verifyAppCheck } from '../_shared/auth.ts';
import { checkRateLimit } from '../_shared/rate-limit.ts';

const ai = new GoogleGenAI({ apiKey: Deno.env.get('GEMINI_API_KEY')! });

interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    await verifyAppCheck(req);
    const user = await requireUser(req);

    const allowed = await checkRateLimit(user.id, 'gemini-chat', 30);
    if (!allowed) {
      return new Response(JSON.stringify({ error: 'rate limit exceeded' }), {
        status: 429,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { history, message, targetLanguage } = await req.json() as {
      history: ChatTurn[];
      message: string;
      targetLanguage: string;
    };

    if (typeof message !== 'string' || !message.trim() || message.length > 2000) {
      return new Response(JSON.stringify({ error: 'invalid message' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const contents = [
      ...(history ?? []).map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
      { role: 'user' as const, parts: [{ text: message }] },
    ];

    const res = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents,
      config: {
        systemInstruction:
          `You are Yoko, a friendly ${targetLanguage} language tutor. ` +
          `Keep responses short, encouraging, and at the learner's level.`,
      },
    });

    return new Response(JSON.stringify({ reply: res.text }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    if (err instanceof Response) return err;
    console.error('gemini-chat error', err);
    return new Response(JSON.stringify({ error: 'internal error' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
