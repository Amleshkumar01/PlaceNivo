-- PlaceNivo: activity tracking and streaks.
-- Run once in Supabase Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement is idempotent.
--
-- Design:
--  * The browser never writes tables directly. It calls the RPC functions below,
--    which take the user id from the verified JWT (auth.uid()) and compute the
--    day on the server in IST, so a student cannot fake past days or other users.
--  * One activity row per (user, kind, ref, day). Solving the same problem twice
--    on the same day counts once; practising the same topic on a new day counts again.

-- 1. Tables -------------------------------------------------------------------

create table if not exists public.activity_events (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users (id) on delete cascade,
  kind        text not null check (kind in ('dsa', 'aptitude', 'interview')),
  ref         text not null check (char_length(ref) between 1 and 120),
  score       smallint check (score between 0 and 100),
  day         date not null,
  created_at  timestamptz not null default now(),
  unique (user_id, kind, ref, day)
);

create index if not exists activity_events_user_day_idx
  on public.activity_events (user_id, day desc);

create table if not exists public.dsa_solved (
  user_id     uuid not null references auth.users (id) on delete cascade,
  problem_id  text not null check (char_length(problem_id) between 1 and 120),
  solved_at   timestamptz not null default now(),
  primary key (user_id, problem_id)
);

-- 2. Row Level Security: users can only read their own rows ------------------

alter table public.activity_events enable row level security;
alter table public.dsa_solved      enable row level security;

drop policy if exists "read own activity" on public.activity_events;
create policy "read own activity" on public.activity_events
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "read own solved" on public.dsa_solved;
create policy "read own solved" on public.dsa_solved
  for select to authenticated using ((select auth.uid()) = user_id);

-- Writes go only through the functions below; reads are gated by the policies above.
-- Grant SELECT explicitly (Supabase's default grants don't always reach the
-- authenticated role), then remove write access and all anon access.
grant select on public.activity_events to authenticated;
grant select on public.dsa_solved      to authenticated;
revoke insert, update, delete on public.activity_events from anon, authenticated;
revoke insert, update, delete on public.dsa_solved      from anon, authenticated;
revoke all on public.activity_events from anon;
revoke all on public.dsa_solved      from anon;

-- 3. Functions ----------------------------------------------------------------

-- Log one practice activity for the signed-in user (today, IST).
create or replace function public.log_activity(p_kind text, p_ref text, p_score smallint default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  insert into public.activity_events (user_id, kind, ref, score, day)
  values (uid, p_kind, p_ref, p_score, (now() at time zone 'Asia/Kolkata')::date)
  on conflict (user_id, kind, ref, day)
  do update set score = greatest(coalesce(excluded.score, 0), coalesce(public.activity_events.score, 0));
end;
$$;

-- Mark or unmark a DSA problem as solved. Unmarking removes only today's
-- activity for it, so past streak days are never rewritten.
create or replace function public.set_dsa_solved(p_problem_id text, p_solved boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '42501';
  end if;
  if p_solved then
    insert into public.dsa_solved (user_id, problem_id)
    values (uid, p_problem_id)
    on conflict do nothing;
    insert into public.activity_events (user_id, kind, ref, day)
    values (uid, 'dsa', p_problem_id, today)
    on conflict do nothing;
  else
    delete from public.dsa_solved where user_id = uid and problem_id = p_problem_id;
    delete from public.activity_events
      where user_id = uid and kind = 'dsa' and ref = p_problem_id and day = today;
  end if;
end;
$$;

-- Daily totals for the signed-in user (powers the streak and the heatmap).
-- security definer + an explicit user_id filter means it works even if table
-- grants are off, while still only ever returning the caller's own rows.
create or replace function public.activity_days()
returns table (day date, total int, dsa int, aptitude int, interview int)
language sql
stable
security definer
set search_path = ''
as $$
  select
    e.day,
    count(*)::int,
    (count(*) filter (where e.kind = 'dsa'))::int,
    (count(*) filter (where e.kind = 'aptitude'))::int,
    (count(*) filter (where e.kind = 'interview'))::int
  from public.activity_events e
  where e.user_id = (select auth.uid())
  group by e.day
  order by e.day;
$$;

revoke execute on function public.log_activity(text, text, smallint) from public, anon;
revoke execute on function public.set_dsa_solved(text, boolean)      from public, anon;
revoke execute on function public.activity_days()                    from public, anon;
grant  execute on function public.log_activity(text, text, smallint) to authenticated;
grant  execute on function public.set_dsa_solved(text, boolean)      to authenticated;
grant  execute on function public.activity_days()                    to authenticated;
