-- ============================================
-- NurPath Ramadan SaaS - Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  city text default 'Mecca',
  country text default 'SA',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================
-- IBADAH LOGS TABLE
-- ============================================
create table if not exists public.ibadah_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  date date not null,
  fasting boolean default false,
  fajr boolean default false,
  dhuhr boolean default false,
  asr boolean default false,
  maghrib boolean default false,
  isha boolean default false,
  taraweeh boolean default false,
  quran_pages integer default 0,
  charity_amount numeric(10,2) default 0,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, date)
);

-- ============================================
-- DONATIONS TABLE
-- ============================================
create table if not exists public.donations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  amount numeric(10,2) not null,
  cause text not null default 'General',
  message text,
  is_anonymous boolean default false,
  created_at timestamptz default now()
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Profiles RLS
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Ibadah Logs RLS
alter table public.ibadah_logs enable row level security;

create policy "Users can view own ibadah logs"
  on public.ibadah_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert own ibadah logs"
  on public.ibadah_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can update own ibadah logs"
  on public.ibadah_logs for update
  using (auth.uid() = user_id);

create policy "Users can delete own ibadah logs"
  on public.ibadah_logs for delete
  using (auth.uid() = user_id);

-- Donations RLS
alter table public.donations enable row level security;

create policy "Users can view own donations"
  on public.donations for select
  using (auth.uid() = user_id);

create policy "Users can insert own donations"
  on public.donations for insert
  with check (auth.uid() = user_id);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger ibadah_logs_updated_at
  before update on public.ibadah_logs
  for each row execute procedure public.handle_updated_at();

-- ============================================
-- ENABLE REALTIME
-- ============================================
alter publication supabase_realtime add table public.ibadah_logs;
alter publication supabase_realtime add table public.donations;
