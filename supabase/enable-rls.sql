-- 資料表存取保護（RLS）。2026/12/23 已套用到正式資料庫。
-- 網站訪客只能讀公開內容；文章與成分資料一律在 Supabase 後台修改。
-- GitHub Actions 使用 service_role，不受影響。

alter table public.articles enable row level security;
create policy "public read published articles" on public.articles
  for select to anon, authenticated using (published = true);
revoke insert, update, delete, truncate on public.articles from anon, authenticated;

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

alter policy "Allow public read forbidden_words" on public.forbidden_words to anon, authenticated;
alter policy "Allow public read violation_cases" on public.violation_cases to anon, authenticated;
