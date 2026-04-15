-- ============================================================
-- edgewisetx Complete Schema v2
-- Run this fresh in Supabase SQL Editor
-- ============================================================

create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────
-- JOBS
-- ─────────────────────────────────────────
create table if not exists public.jobs (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid references auth.users(id) on delete set null,
  title        text not null,
  company      text not null,
  location     text,
  salary_range text,
  type         text default 'Full-time',
  description  text,
  apply_url    text,
  created_at   timestamptz default now()
);
alter table public.jobs enable row level security;
create policy "Jobs are public"          on public.jobs for select using (true);
create policy "Auth users can post jobs" on public.jobs for insert with check (auth.uid() = user_id);
create policy "Users manage own jobs"    on public.jobs for update using (auth.uid() = user_id);
create policy "Users delete own jobs"    on public.jobs for delete using (auth.uid() = user_id);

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
  published      boolean default true,
  published_date date default current_date,
  created_at     timestamptz default now()
);
alter table public.blog_posts enable row level security;
create policy "Published posts are public" on public.blog_posts for select using (published = true);
create policy "Auth users can draft posts" on public.blog_posts for insert with check (auth.uid() = user_id);
create policy "Users manage own posts"     on public.blog_posts for update using (auth.uid() = user_id);
create policy "Users delete own posts"     on public.blog_posts for delete using (auth.uid() = user_id);

-- Seed 10 blog posts
insert into public.blog_posts (title, excerpt, content, published, published_date) values
('Welcome to edgewisetx — Building Communities That Last', 'We built edgewisetx because communities deserve better than rented space on platforms that can vanish or change their rules overnight.', 'Communities are the backbone of every movement, industry, and culture shift. Yet most community builders are at the mercy of algorithms, platform policies, and the ever-present fear of deplatforming. edgewisetx was built to change that. We give communities a permanent, owned, monetized home — one that grows with them.', true, current_date - 9),
('How to Turn Your Community Into a Revenue Stream', 'Membership fees, digital products, courses, events — your community can generate real income without compromising trust.', 'The most successful community builders have one thing in common: they treat their community as an asset, not just an audience. On edgewisetx, you can set up tiered memberships, sell courses directly to your members, host paid events, and collect dues automatically. This post walks through each revenue stream and how to activate them.', true, current_date - 8),
('Communities vs Followers: Why Ownership Changes Everything', 'Followers can be taken away. A community you own cannot. Here is why the distinction matters more than ever.', 'When a platform changes its algorithm, follower-based creators lose reach overnight. Community owners do not. Your members opted in, gave you direct contact, and chose to be there. edgewisetx gives you the tools to make that relationship permanent and valuable.', true, current_date - 7),
('Spotlight: How African Startups Are Using edgewisetx to Get Discovered', 'From Lagos to Nairobi, founders are using the Spotlight feature to gain visibility, votes, and early users.', 'The edgewisetx Spotlight feature was built for founders who are tired of pitching in rooms where no one is listening. By listing your startup, you get voted on by a real community of builders, investors, and early adopters. This post features five African startups who went from zero to noticed in under 30 days.', true, current_date - 6),
('The edgewisetx Job Board: Hiring Inside Communities That Care', 'Why posting a job in a community beats posting on a generic job board every time.', 'Generic job boards get generic applicants. When you post a job on edgewisetx, your listing reaches people who are already passionate about your space. Community-native hiring means faster time-to-hire, better culture fit, and lower churn. Here is how to post your first role and what to expect.', true, current_date - 5),
('How to Host a Paid Event on edgewisetx in Under 10 Minutes', 'From idea to ticketed event — a step by step guide for community builders and creators.', 'Events are one of the fastest ways to monetize a community. Whether you are hosting a masterclass, a networking night, or a virtual bootcamp, edgewisetx gives you the infrastructure to set it up, sell tickets, and manage attendance all in one place. This walkthrough covers everything from creating the event to collecting payment.', true, current_date - 4),
('Sub-hubs Explained: Why Niche Beats Broad Every Time', 'The most engaged communities are not the biggest ones. They are the most focused. Sub-hubs let you go deep without losing members.', 'When a community grows, it risks becoming a noisy feed where nothing feels relevant. Sub-hubs solve this by letting members self-select into the conversations that matter most to them — whether that is a learning hub, a product feedback channel, or an investment track. This post explains how to structure sub-hubs for maximum engagement.', true, current_date - 3),
('Community Analytics: What to Measure and What to Ignore', 'Vanity metrics will mislead you. Here are the numbers that actually tell you if your community is healthy.', 'Most community platforms show you member count and post count. edgewisetx goes further — tracking member activity, retention, revenue per member, and engagement by sub-hub. This post breaks down which metrics predict long-term community health and how to use the edgewisetx analytics dashboard to track them.', true, current_date - 2),
('Donations and Charity Drives Inside Your Community', 'Communities have rallied to raise millions for causes. edgewisetx makes it simple to run a donation drive with full transparency.', 'Some of the most powerful moments in community history have been fundraisers. The edgewisetx donation feature lets you create a goal, share a progress bar with your members, and collect contributions directly — with every transaction recorded transparently on your community dashboard.', true, current_date - 1),
('What is Coming Next for edgewisetx in 2025', 'A look at the roadmap: Spaces, live audio, mobile apps, and the creator economy features launching this year.', 'We have been heads-down building and the roadmap is full. Here is what is coming: Spaces for live audio rooms inside communities, a mobile app for iOS and Android, deeper creator monetization tools including affiliate programs and revenue splits, and a public API for developers who want to build on top of edgewisetx. We are just getting started.', true, current_date);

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
create policy "Startups are public"          on public.startups for select using (true);
create policy "Auth users can list startups" on public.startups for insert with check (auth.uid() = user_id);
create policy "Users manage own startups"    on public.startups for update using (auth.uid() = user_id);
create policy "Users delete own startups"    on public.startups for delete using (auth.uid() = user_id);

-- Vote tracking table (one vote per user per startup)
create table if not exists public.startup_votes (
  id         uuid primary key default uuid_generate_v4(),
  startup_id uuid references public.startups(id) on delete cascade,
  user_id    uuid references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  unique(startup_id, user_id)
);
alter table public.startup_votes enable row level security;
create policy "Votes are public"        on public.startup_votes for select using (true);
create policy "Auth users can vote"     on public.startup_votes for insert with check (auth.uid() = user_id);
create policy "Users delete own votes"  on public.startup_votes for delete using (auth.uid() = user_id);

-- Safe vote function (one per user, can't vote own startup)
create or replace function vote_for_startup(p_startup_id uuid, p_user_id uuid)
returns jsonb language plpgsql security definer as $$
declare
  v_owner uuid;
  v_existing uuid;
begin
  select user_id into v_owner from public.startups where id = p_startup_id;
  if v_owner = p_user_id then
    return jsonb_build_object('error', 'cannot_vote_own');
  end if;
  select id into v_existing from public.startup_votes where startup_id = p_startup_id and user_id = p_user_id;
  if v_existing is not null then
    return jsonb_build_object('error', 'already_voted');
  end if;
  insert into public.startup_votes (startup_id, user_id) values (p_startup_id, p_user_id);
  update public.startups set vote_count = vote_count + 1 where id = p_startup_id;
  return jsonb_build_object('success', true);
end;
$$;

-- Safe boost function (cannot boost own startup)
create or replace function boost_startup(p_startup_id uuid, p_user_id uuid)
returns jsonb language plpgsql security definer as $$
declare
  v_owner uuid;
begin
  select user_id into v_owner from public.startups where id = p_startup_id;
  if v_owner = p_user_id then
    return jsonb_build_object('error', 'cannot_boost_own');
  end if;
  update public.startups set boost_count = boost_count + 1 where id = p_startup_id;
  return jsonb_build_object('success', true);
end;
$$;

-- ─────────────────────────────────────────
-- COMMUNITIES
-- ─────────────────────────────────────────
create table if not exists public.communities (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid references auth.users(id) on delete set null,
  name         text not null,
  description  text,
  category     text,
  image_url    text,
  member_count int default 1,
  post_count   int default 0,
  is_private   boolean default false,
  created_at   timestamptz default now()
);
alter table public.communities enable row level security;
create policy "Public communities visible"       on public.communities for select using (is_private = false);
create policy "Auth users can create"            on public.communities for insert with check (auth.uid() = user_id);
create policy "Owners can update communities"    on public.communities for update using (auth.uid() = user_id);
create policy "Owners can delete communities"    on public.communities for delete using (auth.uid() = user_id);

-- Community members
create table if not exists public.community_members (
  id           uuid primary key default uuid_generate_v4(),
  community_id uuid references public.communities(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete cascade,
  role         text default 'member',
  joined_at    timestamptz default now(),
  unique(community_id, user_id)
);
alter table public.community_members enable row level security;
create policy "Members are public"        on public.community_members for select using (true);
create policy "Auth users can join"       on public.community_members for insert with check (auth.uid() = user_id);
create policy "Users can leave"           on public.community_members for delete using (auth.uid() = user_id);

-- Join community function
create or replace function join_community(p_community_id uuid, p_user_id uuid)
returns jsonb language plpgsql security definer as $$
declare v_existing uuid;
begin
  select id into v_existing from public.community_members where community_id = p_community_id and user_id = p_user_id;
  if v_existing is not null then return jsonb_build_object('error', 'already_member'); end if;
  insert into public.community_members (community_id, user_id) values (p_community_id, p_user_id);
  update public.communities set member_count = member_count + 1 where id = p_community_id;
  return jsonb_build_object('success', true);
end;
$$;

-- Community chat messages
create table if not exists public.community_messages (
  id           uuid primary key default uuid_generate_v4(),
  community_id uuid references public.communities(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete cascade,
  content      text not null,
  created_at   timestamptz default now()
);
alter table public.community_messages enable row level security;
create policy "Messages visible to all"   on public.community_messages for select using (true);
create policy "Auth users can message"    on public.community_messages for insert with check (auth.uid() = user_id);
create policy "Users delete own messages" on public.community_messages for delete using (auth.uid() = user_id);

-- Community polls/live voting
create table if not exists public.community_polls (
  id           uuid primary key default uuid_generate_v4(),
  community_id uuid references public.communities(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete cascade,
  question     text not null,
  options      jsonb not null default '[]',
  votes        jsonb not null default '{}',
  ends_at      timestamptz,
  created_at   timestamptz default now()
);
alter table public.community_polls enable row level security;
create policy "Polls are public"           on public.community_polls for select using (true);
create policy "Auth users can create poll" on public.community_polls for insert with check (auth.uid() = user_id);
create policy "Owners update polls"        on public.community_polls for update using (auth.uid() = user_id);

-- Poll vote function (one per user per poll)
create or replace function vote_on_poll(p_poll_id uuid, p_user_id uuid, p_option text)
returns jsonb language plpgsql security definer as $$
declare
  v_votes jsonb;
  v_user_key text := p_user_id::text;
begin
  select votes into v_votes from public.community_polls where id = p_poll_id;
  if v_votes ? v_user_key then return jsonb_build_object('error', 'already_voted'); end if;
  update public.community_polls set votes = votes || jsonb_build_object(v_user_key, p_option) where id = p_poll_id;
  return jsonb_build_object('success', true);
end;
$$;

-- Community donations
create table if not exists public.community_donations (
  id           uuid primary key default uuid_generate_v4(),
  community_id uuid references public.communities(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete set null,
  amount       numeric not null,
  currency     text default 'USD',
  message      text,
  created_at   timestamptz default now()
);
alter table public.community_donations enable row level security;
create policy "Donations visible to all"  on public.community_donations for select using (true);
create policy "Auth users can donate"     on public.community_donations for insert with check (auth.uid() = user_id);

-- Sub-hubs
create table if not exists public.sub_hubs (
  id           uuid primary key default uuid_generate_v4(),
  community_id uuid references public.communities(id) on delete cascade,
  user_id      uuid references auth.users(id) on delete set null,
  name         text not null,
  description  text,
  hub_type     text default 'general',
  created_at   timestamptz default now()
);
alter table public.sub_hubs enable row level security;
create policy "Sub-hubs are public"        on public.sub_hubs for select using (true);
create policy "Auth users create sub-hubs" on public.sub_hubs for insert with check (auth.uid() = user_id);
create policy "Owners manage sub-hubs"     on public.sub_hubs for update using (auth.uid() = user_id);
create policy "Owners delete sub-hubs"     on public.sub_hubs for delete using (auth.uid() = user_id);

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
create policy "Anyone can submit contact" on public.contact_messages for insert with check (true);
create policy "Admins read contacts"      on public.contact_messages for select using (auth.role() = 'service_role');

-- Enable realtime for chat
alter publication supabase_realtime add table public.community_messages;
alter publication supabase_realtime add table public.community_polls;
