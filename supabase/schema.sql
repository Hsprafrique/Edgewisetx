-- ============================================================
-- GAMMS Supabase Schema
-- Run this in your Supabase SQL Editor to set up the database
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────
-- JOBS
-- ─────────────────────────────────────────
create table if not exists public.jobs (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete set null,
  title       text not null,
  company     text not null,
  location    text,
  salary_range text,
  type        text default 'Full-time',
  description text,
  apply_url   text,
  created_at  timestamptz default now()
);

alter table public.jobs enable row level security;

-- Anyone can read jobs
create policy "Jobs are public" on public.jobs for select using (true);
-- Authenticated users can insert
create policy "Auth users can post jobs" on public.jobs for insert with check (auth.uid() = user_id);
-- Users can edit/delete their own
create policy "Users manage own jobs" on public.jobs for update using (auth.uid() = user_id);
create policy "Users delete own jobs" on public.jobs for delete using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- BLOG POSTS
-- ─────────────────────────────────────────
create table if not exists public.blog_posts (
  id             uuid primary key default uuid_generate_v4(),
  user_id        uuid references auth.users(id) on delete set null,
  title          text not null,
  excerpt        text,
  content        text,
  image_url      text,
  published      boolean default false,
  published_date date,
  created_at     timestamptz default now()
);

alter table public.blog_posts enable row level security;

create policy "Published posts are public" on public.blog_posts for select using (published = true);
create policy "Auth users can draft posts" on public.blog_posts for insert with check (auth.uid() = user_id);
create policy "Users manage own posts" on public.blog_posts for update using (auth.uid() = user_id);
create policy "Users delete own posts" on public.blog_posts for delete using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- STARTUPS (Spotlight)
-- ─────────────────────────────────────────
create table if not exists public.startups (
  id             uuid primary key default uuid_generate_v4(),
  user_id        uuid references auth.users(id) on delete set null,
  name           text not null,
  tagline        text,
  description    text,
  website_url    text,
  logo_url       text,
  category       text,
  founder_name   text,
  vote_count     int default 0,
  boost_count    int default 0,
  follower_count int default 0,
  created_at     timestamptz default now()
);

alter table public.startups enable row level security;

create policy "Startups are public" on public.startups for select using (true);
create policy "Auth users can list startups" on public.startups for insert with check (auth.uid() = user_id);
create policy "Users manage own startups" on public.startups for update using (auth.uid() = user_id);
create policy "Users delete own startups" on public.startups for delete using (auth.uid() = user_id);

-- Atomic vote increment (callable by any authed user)
create or replace function increment_startup_votes(startup_id uuid)
returns void language sql security definer as $$
  update public.startups set vote_count = vote_count + 1 where id = startup_id;
$$;

-- Atomic boost increment
create or replace function increment_startup_boosts(startup_id uuid)
returns void language sql security definer as $$
  update public.startups set boost_count = boost_count + 1 where id = startup_id;
$$;

-- ─────────────────────────────────────────
-- COMMUNITIES
-- ─────────────────────────────────────────
create table if not exists public.communities (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete set null,
  name        text not null,
  description text,
  category    text,
  member_count int default 0,
  image_url   text,
  is_private  boolean default false,
  created_at  timestamptz default now()
);

alter table public.communities enable row level security;

create policy "Public communities are visible" on public.communities for select using (is_private = false);
create policy "Auth users can create communities" on public.communities for insert with check (auth.uid() = user_id);
create policy "Users manage own communities" on public.communities for update using (auth.uid() = user_id);

-- ─────────────────────────────────────────
-- CONTACT MESSAGES
-- ─────────────────────────────────────────
create table if not exists public.contact_messages (
  id         uuid primary key default uuid_generate_v4(),
  name       text not null,
  email      text not null,
  subject    text,
  message    text not null,
  created_at timestamptz default now()
);

alter table public.contact_messages enable row level security;

-- Anyone can submit a contact message (public insert)
create policy "Anyone can submit contact" on public.contact_messages for insert with check (true);
-- Only service role (admin) can read messages
create policy "Admins read contacts" on public.contact_messages for select using (auth.role() = 'service_role');
