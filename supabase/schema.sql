-- Pailay Core Schema (Supabase Postgres)
create extension if not exists "uuid-ossp";

create type public.user_role as enum ('listener', 'artist', 'admin');
create type public.withdrawal_status as enum ('pending', 'approved', 'rejected', 'paid');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text unique not null,
  role public.user_role not null default 'listener',
  created_at timestamptz not null default now()
);

create table public.wallets (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  balance_kobo bigint not null default 0,
  total_earned_kobo bigint not null default 0,
  created_at timestamptz not null default now(),
  unique (user_id)
);

create table public.songs (
  id uuid primary key default uuid_generate_v4(),
  artist_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  audio_url text not null,
  cover_url text not null,
  budget_kobo bigint not null,
  platform_fee_kobo bigint not null,
  distributable_kobo bigint not null,
  created_at timestamptz not null default now()
);

create table public.listen_events (
  id uuid primary key default uuid_generate_v4(),
  listener_id uuid not null references public.profiles(id) on delete cascade,
  song_id uuid not null references public.songs(id) on delete cascade,
  play_time_seconds int not null,
  completion_percent numeric(5,2) not null,
  ip_address inet,
  device_fingerprint text,
  reward_kobo bigint not null default 0,
  created_at timestamptz not null default now()
);

create unique index listen_24h_unique
  on public.listen_events (listener_id, song_id, date_trunc('day', created_at));

create table public.withdrawals (
  id uuid primary key default uuid_generate_v4(),
  listener_id uuid not null references public.profiles(id) on delete cascade,
  amount_kobo bigint not null,
  provider text not null check (provider in ('paystack', 'stripe')),
  status public.withdrawal_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.fraud_signals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  event_type text not null,
  risk_score int not null check (risk_score between 0 and 100),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.songs enable row level security;
alter table public.listen_events enable row level security;
alter table public.withdrawals enable row level security;
alter table public.fraud_signals enable row level security;

create policy "Users view own profile" on public.profiles
for select using (auth.uid() = id);

create policy "Artists manage own songs" on public.songs
for all using (auth.uid() = artist_id) with check (auth.uid() = artist_id);

create policy "Listeners insert own listens" on public.listen_events
for insert with check (auth.uid() = listener_id);

create policy "Listeners view own listens" on public.listen_events
for select using (auth.uid() = listener_id);

create policy "Listeners view own wallet" on public.wallets
for select using (auth.uid() = user_id);

create policy "Listeners request own withdrawals" on public.withdrawals
for insert with check (auth.uid() = listener_id);

-- Admin-specific logic should be implemented via Supabase service role or Edge Functions.
