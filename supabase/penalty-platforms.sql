-- 各平台裁罰統計（首頁表格）與廣告網址。2026/12/23 已套用到正式資料庫。
alter table public.penalty_records
  add column if not exists platforms text[] not null default '{}',
  add column if not exists ad_urls text;
create index if not exists penalty_records_platforms_idx on public.penalty_records using gin (platforms);

create or replace view public.penalty_platform_stats with (security_invoker = true) as
select p.platform,
  count(*) filter (where r.source = '食藥署開放資料') as total,
  count(*) filter (where r.source = '食藥署開放資料' and r.decision_date >= '2024-01-01') as recent,
  count(*) filter (where r.source <> '食藥署開放資料') as taipei_cases,
  round(avg(r.fine) filter (where r.source <> '食藥署開放資料')) as fine_avg,
  min(r.fine) filter (where r.source <> '食藥署開放資料') as fine_min,
  max(r.fine) filter (where r.source <> '食藥署開放資料') as fine_max,
  max(r.decision_date) as latest,
  percentile_cont(0.5) within group (order by r.fine::float8) filter (where r.source <> '食藥署開放資料') as fine_median
from public.penalty_records r cross join lateral unnest(r.platforms) as p(platform)
where coalesce(r.penalty, '') not in ('輔導結案', '未違規結案')
group by p.platform;
revoke all on public.penalty_platform_stats from anon, authenticated;
grant select on public.penalty_platform_stats to anon, authenticated;
