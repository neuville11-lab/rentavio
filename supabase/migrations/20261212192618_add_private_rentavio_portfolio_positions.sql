create table public.rentavio_portfolio_positions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  payload jsonb not null,
  revision integer not null default 1 check (revision between 1 and 1000000),
  created_at timestamptz not null default now(),
  constraint rentavio_portfolio_payload_object check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 60000),
  constraint rentavio_portfolio_payload_fields check (
    (jsonb_typeof(payload->'platform') = 'string' and length(btrim(payload->>'platform')) between 1 and 60
     and jsonb_typeof(payload->'name') = 'string' and length(btrim(payload->>'name')) between 1 and 110
     and case when jsonb_typeof(payload->'snapshots') = 'array' then jsonb_array_length(payload->'snapshots') between 1 and 120 else false end) is true
  )
);
create index rentavio_portfolio_owner_created_idx on public.rentavio_portfolio_positions (user_id, created_at);
alter table public.rentavio_portfolio_positions enable row level security;
revoke all on table public.rentavio_portfolio_positions from public, anon, authenticated;
grant select, insert, delete on table public.rentavio_portfolio_positions to authenticated;
grant update (payload, revision) on table public.rentavio_portfolio_positions to authenticated;
create policy portfolio_google_owner on public.rentavio_portfolio_positions
  to authenticated
  using (
    (select auth.uid()) = user_id
    and ((select auth.jwt() -> 'app_metadata' ->> 'provider') = 'google'
      or coalesce((select auth.jwt() -> 'app_metadata' -> 'providers') ? 'google', false))
  )
  with check (
    (select auth.uid()) = user_id
    and ((select auth.jwt() -> 'app_metadata' ->> 'provider') = 'google'
      or coalesce((select auth.jwt() -> 'app_metadata' -> 'providers') ? 'google', false))
  );
