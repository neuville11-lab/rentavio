create table public.rentavio_radar (
 user_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null default '{"offers":[],"samples":[]}'::jsonb,
 revision bigint not null default 1 check (revision > 0),
 updated_at timestamptz not null default now(),
 constraint radar_payload_shape check (jsonb_typeof(payload)='object' and payload ? 'offers' and payload ? 'samples' and jsonb_typeof(payload->'offers')='array' and jsonb_typeof(payload->'samples')='array' and octet_length(payload::text)<=2000000)
);
alter table public.rentavio_radar enable row level security;
revoke all on public.rentavio_radar from public, anon, authenticated;
grant select,insert,update on public.rentavio_radar to authenticated;
create policy radar_select_own on public.rentavio_radar for select to authenticated using ((select auth.uid())=user_id);
create policy radar_insert_own on public.rentavio_radar for insert to authenticated with check ((select auth.uid())=user_id);
create policy radar_update_own on public.rentavio_radar for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);