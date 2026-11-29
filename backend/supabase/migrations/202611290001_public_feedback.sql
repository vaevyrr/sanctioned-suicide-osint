create table if not exists public.public_feedback (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('Website issue','Accessibility','Suggestion','Reader experience','Other')),
  message text not null check (char_length(message) between 1 and 3000),
  reply_email text,
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','reviewing','resolved','closed'))
);

create table if not exists public.public_form_rate_limits (
  key_hash text not null,
  day date not null,
  submissions integer not null default 0,
  primary key (key_hash, day)
);

alter table public.public_feedback enable row level security;
alter table public.public_form_rate_limits enable row level security;

revoke all on public.public_feedback from anon, authenticated;
revoke all on public.public_form_rate_limits from anon, authenticated;

create or replace function public.consume_public_form_rate_limit(
  p_key_hash text,
  p_day date,
  p_limit integer
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  delete from public.public_form_rate_limits where day < p_day - 14;

  insert into public.public_form_rate_limits(key_hash, day, submissions)
  values (p_key_hash, p_day, 1)
  on conflict (key_hash, day)
  do update set submissions = public.public_form_rate_limits.submissions + 1
  where public.public_form_rate_limits.submissions < p_limit
  returning submissions into current_count;

  return current_count is not null;
end;
$$;

revoke all on function public.consume_public_form_rate_limit(text,date,integer) from public, anon, authenticated;
grant execute on function public.consume_public_form_rate_limit(text,date,integer) to service_role;
