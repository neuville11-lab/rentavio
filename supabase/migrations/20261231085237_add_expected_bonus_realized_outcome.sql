alter table public.bet4fun_expected_bonuses
  add column if not exists actual_date date,
  add column if not exists actual_amount numeric(12,2),
  add constraint bet4fun_expected_bonuses_actual_pair check (
    (actual_date is null and actual_amount is null) or
    (status = 'received' and actual_date is not null and actual_amount is not null and actual_amount >= 0 and actual_amount <= 9999999999.99)
  );
comment on column public.bet4fun_expected_bonuses.actual_date is 'Effective realized date, explicitly recorded by owner; null for historical unverified receipts.';
comment on column public.bet4fun_expected_bonuses.actual_amount is 'Realized net gain in EUR; null for historical unverified receipts.';