create table public.bet4fun_expected_bonuses (
  user_id uuid not null references auth.users(id) on delete cascade,
  id uuid not null default gen_random_uuid(),
  bookmaker text not null check (bookmaker = btrim(bookmaker) and char_length(bookmaker) between 1 and 90),
  expected_date date not null check (isfinite(expected_date)),
  amount numeric(12,2) not null check (amount > 0 and amount <> 'NaN'::numeric),
  status text not null default 'pending' check (status in ('pending','received','cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key(user_id,id)
);
create unique index bet4fun_expected_bonuses_dedup_idx on public.bet4fun_expected_bonuses(user_id,lower(bookmaker),expected_date,amount);
create index bet4fun_expected_bonuses_date_idx on public.bet4fun_expected_bonuses(user_id,expected_date,id);
alter table public.bet4fun_expected_bonuses enable row level security;
revoke all on public.bet4fun_expected_bonuses from public, anon, authenticated;
grant select,insert,update on public.bet4fun_expected_bonuses to authenticated;
create policy "Read own expected bonuses" on public.bet4fun_expected_bonuses for select to authenticated using ((select auth.uid()) = user_id);
create policy "Insert own expected bonuses" on public.bet4fun_expected_bonuses for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own expected bonuses" on public.bet4fun_expected_bonuses for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
