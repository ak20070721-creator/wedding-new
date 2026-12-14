-- Run this in your Supabase SQL Editor to create the RSVP table and RLS policies.
-- Anon users can INSERT responses only (no public SELECT/UPDATE/DELETE).

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  guest_name text not null check (char_length(trim(guest_name)) >= 2),
  guests_count integer not null check (guests_count between 1 and 10),
  attending text not null check (attending in ('yes', 'no', 'maybe')),
  attending_day text check (attending_day in ('17-jan', '18-jan', 'both') or attending_day is null),
  message text
);

alter table public.rsvps enable row level security;

-- Allow guests (anon role) to submit RSVPs only
create policy "Allow public RSVP submissions"
  on public.rsvps
  for insert
  to anon
  with check (true);
