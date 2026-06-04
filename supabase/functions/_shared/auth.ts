import { createClient } from 'jsr:@supabase/supabase-js@2';

export interface AuthedUser {
  id: string;
  email?: string;
}

/**
 * Extract + verify the caller's user from the Authorization header.
 * Throws Response(401) if invalid.
 */
export async function requireUser(req: Request): Promise<AuthedUser> {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    throw new Response(JSON.stringify({ error: 'missing bearer token' }), { status: 401 });
  }
  const token = authHeader.slice('Bearer '.length);
  const client = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_ANON_KEY')!,
    { global: { headers: { Authorization: `Bearer ${token}` } } },
  );
  const { data, error } = await client.auth.getUser(token);
  if (error || !data.user) {
    throw new Response(JSON.stringify({ error: 'invalid token' }), { status: 401 });
  }
  return { id: data.user.id, email: data.user.email };
}

/**
 * Optional Firebase App Check verification.
 * Set APP_CHECK_REQUIRED=true in production to enforce.
 * Token verification uses Firebase Admin REST endpoint to avoid native deps.
 */
export async function verifyAppCheck(req: Request): Promise<void> {
  if (Deno.env.get('APP_CHECK_REQUIRED') !== 'true') return;
  const token = req.headers.get('x-firebase-appcheck');
  if (!token) {
    throw new Response(JSON.stringify({ error: 'app check missing' }), { status: 401 });
  }
  const projectId = Deno.env.get('FIREBASE_PROJECT_ID');
  const apiKey = Deno.env.get('FIREBASE_WEB_API_KEY');
  if (!projectId || !apiKey) return;
  const res = await fetch(
    `https://firebaseappcheck.googleapis.com/v1/projects/${projectId}:verifyAppCheckToken?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ appCheckToken: token }),
    },
  );
  if (!res.ok) {
    throw new Response(JSON.stringify({ error: 'app check rejected' }), { status: 401 });
  }
}
