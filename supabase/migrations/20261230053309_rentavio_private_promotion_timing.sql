create table public.rentavio_promo_timing (
 promo_name text primary key check (length(promo_name) between 1 and 100),
 summary text not null,
 requirements text not null,
 credit text not null,
 withdraw text not null,
 total text not null,
 known_days integer check (known_days is null or known_days >= 0),
 known_phase text not null,
 reviewed_on date not null
);
alter table public.rentavio_promo_timing enable row level security;
revoke all on public.rentavio_promo_timing from public, anon, authenticated;
grant select on public.rentavio_promo_timing to authenticated;
create policy rentavio_promo_timing_owner_read on public.rentavio_promo_timing for select to authenticated using ((select auth.uid()) is not null and (select public.is_bet4fun_owner()));
