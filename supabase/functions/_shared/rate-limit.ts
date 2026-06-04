import { createClient } from 'jsr:@supabase/supabase-js@2';

/**
 * Per-user rate limit using a Postgres counter table.
 * Returns true if the request is allowed, false if rate-limited.
 *
 * Schema (see migrations/0001_init.sql):
 *   create table rate_limits (
 *     user_id uuid not null,
 *     bucket text not null,
 *     window_start timestamptz not null default now(),
 *     count int not null default 0,
 *     primary key (user_id, bucket)
 *   );
 */
export async function checkRateLimit(
  userId: string,
  bucket: string,
  maxPerMinute: number,
): Promise<boolean> {
  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );

  const { data, error } = await admin.rpc('increment_rate_limit', {
    p_user_id: userId,
    p_bucket: bucket,
  });
  if (error) {
    console.error('rate_limit rpc failed', error);
    return true;
  }
  return (data as number) <= maxPerMinute;
}
