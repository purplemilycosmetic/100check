-- 資料表存取保護（RLS）。2026/12/23 已套用到正式資料庫。
-- 訪客：只能讀公開內容；管理員：列在 admin_users 的帳號才能管理文章。
-- GitHub Actions 使用 service_role，不受影響。

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz default now()
);
alter table public.admin_users enable row level security;
revoke all on public.admin_users from anon, authenticated;
grant select on public.admin_users to authenticated;
create policy "read own admin row" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

alter table public.articles enable row level security;
create policy "public read published articles" on public.articles
  for select to anon, authenticated using (published = true);
create policy "admin manage articles" on public.articles
  for all to authenticated
  using (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.admin_users a where a.user_id = (select auth.uid())));
revoke insert, update, delete, truncate on public.articles from anon;
revoke truncate on public.articles from authenticated;

alter table public.restricted_ingredients enable row level security;
create policy "public read restricted_ingredients" on public.restricted_ingredients
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.restricted_ingredients from anon, authenticated;

alter table public.ingredients_dictionary enable row level security;
create policy "public read ingredients_dictionary" on public.ingredients_dictionary
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.ingredients_dictionary from anon, authenticated;

alter table public.site_visits enable row level security;
create policy "public read site_visits" on public.site_visits
  for select to anon, authenticated using (true);
create policy "public record visit" on public.site_visits
  for insert to anon, authenticated
  with check (visited_at between now() - interval '1 minute' and now() + interval '1 minute');
revoke update, delete, truncate on public.site_visits from anon, authenticated;

-- 原本只開放未登入者讀取；管理員登入後也要能用 AI 檢核
alter policy "Allow public read forbidden_words" on public.forbidden_words to anon, authenticated;
alter policy "Allow public read violation_cases" on public.violation_cases to anon, authenticated;
