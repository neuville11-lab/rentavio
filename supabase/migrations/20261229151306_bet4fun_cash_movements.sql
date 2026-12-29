create table public.bet4fun_cash_movements (
 user_id uuid not null references auth.users(id) on delete cascade,
 id uuid not null default gen_random_uuid(),
 movement_date date not null,
 bookmaker text not null check (length(btrim(bookmaker)) between 1 and 100),
 movement_type text not null check (movement_type in ('deposit','withdrawal')),
 amount numeric(12,2) not null check (amount > 0),
 concept text not null default '' check (length(concept) <= 200),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 primary key (user_id,id)
);
create index bet4fun_cash_movements_user_date on public.bet4fun_cash_movements (user_id,movement_date desc, id);
alter table public.bet4fun_cash_movements enable row level security;
revoke all on public.bet4fun_cash_movements from public, anon, authenticated;
grant select,insert,update,delete on public.bet4fun_cash_movements to authenticated;
create policy cash_movements_select_own on public.bet4fun_cash_movements for select to authenticated using ((select auth.uid())=user_id);
create policy cash_movements_insert_own on public.bet4fun_cash_movements for insert to authenticated with check ((select auth.uid())=user_id);
create policy cash_movements_update_own on public.bet4fun_cash_movements for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy cash_movements_delete_own on public.bet4fun_cash_movements for delete to authenticated using ((select auth.uid())=user_id);
