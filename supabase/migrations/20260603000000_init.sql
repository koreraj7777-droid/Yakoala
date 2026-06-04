-- ─── Profiles ────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  target_language text not null default 'es',
  native_language text not null default 'en',
  level text not null default 'beginner',
  daily_goal_minutes int not null default 10,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_self_select" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_self_insert" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_self_update" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Auto-create profile row on signup
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─── Chat history ────────────────────────────────────────────
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic text,
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'model')),
  content text not null,
  created_at timestamptz not null default now()
);

create index messages_conversation_id_idx on public.messages(conversation_id);

alter table public.conversations enable row level security;
alter table public.messages enable row level security;

create policy "conversations_self" on public.conversations
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "messages_self" on public.messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ─── Grammar check history ───────────────────────────────────
create table public.grammar_checks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_language text not null,
  input text not null,
  corrected text not null,
  errors jsonb,
  created_at timestamptz not null default now()
);

create index grammar_checks_user_idx on public.grammar_checks(user_id, created_at desc);

alter table public.grammar_checks enable row level security;

create policy "grammar_checks_self" on public.grammar_checks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ─── Rate limiting (per-user, per-bucket, sliding 1-minute window) ───
create table public.rate_limits (
  user_id uuid not null references auth.users(id) on delete cascade,
  bucket text not null,
  window_start timestamptz not null default now(),
  count int not null default 0,
  primary key (user_id, bucket)
);

alter table public.rate_limits enable row level security;
-- No client policies — service role only.

create function public.increment_rate_limit(p_user_id uuid, p_bucket text)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count int;
begin
  insert into public.rate_limits (user_id, bucket, window_start, count)
    values (p_user_id, p_bucket, now(), 1)
  on conflict (user_id, bucket) do update
    set count = case
          when public.rate_limits.window_start < now() - interval '1 minute' then 1
          else public.rate_limits.count + 1
        end,
        window_start = case
          when public.rate_limits.window_start < now() - interval '1 minute' then now()
          else public.rate_limits.window_start
        end
  returning count into v_count;
  return v_count;
end;
$$;

-- ─── Push tokens ─────────────────────────────────────────────
create table public.push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  token text not null unique,
  platform text not null check (platform in ('ios', 'android', 'web')),
  created_at timestamptz not null default now()
);

alter table public.push_tokens enable row level security;

create policy "push_tokens_self" on public.push_tokens
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
