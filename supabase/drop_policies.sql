-- Run this FIRST in Supabase SQL Editor, then run schema.sql
-- ============================================================

-- JOBS
drop policy if exists "Jobs are public" on public.jobs;
drop policy if exists "Auth users can post jobs" on public.jobs;
drop policy if exists "Users manage own jobs" on public.jobs;
drop policy if exists "Users delete own jobs" on public.jobs;

-- BLOG POSTS
drop policy if exists "Published posts are public" on public.blog_posts;
drop policy if exists "Auth users can draft posts" on public.blog_posts;
drop policy if exists "Users manage own posts" on public.blog_posts;
drop policy if exists "Users delete own posts" on public.blog_posts;

-- STARTUPS
drop policy if exists "Startups are public" on public.startups;
drop policy if exists "Auth users can list startups" on public.startups;
drop policy if exists "Users manage own startups" on public.startups;
drop policy if exists "Users delete own startups" on public.startups;

-- STARTUP VOTES
drop policy if exists "Votes are public" on public.startup_votes;
drop policy if exists "Auth users can vote" on public.startup_votes;
drop policy if exists "Users delete own votes" on public.startup_votes;

-- COMMUNITIES
drop policy if exists "Public communities visible" on public.communities;
drop policy if exists "Public communities are visible" on public.communities;
drop policy if exists "Auth users can create" on public.communities;
drop policy if exists "Auth users can create communities" on public.communities;
drop policy if exists "Owners can update communities" on public.communities;
drop policy if exists "Owners can delete communities" on public.communities;

-- COMMUNITY MEMBERS
drop policy if exists "Members are public" on public.community_members;
drop policy if exists "Auth users can join" on public.community_members;
drop policy if exists "Users can leave" on public.community_members;

-- COMMUNITY MESSAGES
drop policy if exists "Messages visible to all" on public.community_messages;
drop policy if exists "Auth users can message" on public.community_messages;
drop policy if exists "Users delete own messages" on public.community_messages;

-- COMMUNITY POLLS
drop policy if exists "Polls are public" on public.community_polls;
drop policy if exists "Auth users can create poll" on public.community_polls;
drop policy if exists "Owners update polls" on public.community_polls;

-- COMMUNITY DONATIONS
drop policy if exists "Donations visible to all" on public.community_donations;
drop policy if exists "Auth users can donate" on public.community_donations;

-- SUB HUBS
drop policy if exists "Sub-hubs are public" on public.sub_hubs;
drop policy if exists "Auth users create sub-hubs" on public.sub_hubs;
drop policy if exists "Owners manage sub-hubs" on public.sub_hubs;
drop policy if exists "Owners delete sub-hubs" on public.sub_hubs;

-- CONTACT MESSAGES
drop policy if exists "Anyone can submit contact" on public.contact_messages;
drop policy if exists "Admins read contacts" on public.contact_messages;

-- Drop old functions so they get recreated cleanly
drop function if exists increment_startup_votes(uuid);
drop function if exists increment_startup_boosts(uuid);
drop function if exists vote_for_startup(uuid, uuid);
drop function if exists boost_startup(uuid, uuid);
drop function if exists join_community(uuid, uuid);
drop function if exists vote_on_poll(uuid, uuid, text);
