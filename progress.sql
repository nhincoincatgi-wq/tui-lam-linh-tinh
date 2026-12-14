-- Run once in the dedicated Nhi Y6 project. No credentials in this script.
begin;
create table public.nhi_y6_progress (
 user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
 revision integer not null default 1 check (revision>0),
 progress jsonb not null check (jsonb_typeof(progress)='object' and octet_length(progress::text)<=262144)
);
alter table public.nhi_y6_progress enable row level security;
revoke all on public.nhi_y6_progress from public, anon, authenticated;
grant select,insert,update on public.nhi_y6_progress to authenticated;
create policy own_progress on public.nhi_y6_progress for all to authenticated
 using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
commit;
