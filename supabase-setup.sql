-- Học Tiếng Trung cùng cô Lê Hằng: cơ sở dữ liệu cho trang quản trị
-- Chạy toàn bộ file này một lần trong Supabase: SQL Editor -> New query -> dán -> Run
-- Nhớ sửa email ở dòng cuối thành email tài khoản quản trị của cô.

-- 1. Lượt mở game (mỗi lần học viên nhập tên)
create table if not exists public.sessions (
  id          uuid primary key default gen_random_uuid(),
  player_id   uuid not null,
  name        text not null check (char_length(name) between 1 and 60),
  device      text,
  os          text,
  browser     text,
  screen      text,
  ua          text,
  created_at  timestamptz not null default now()
);

-- 2. Lượt chơi từng màn (thắng / thua / bỏ dở)
create table if not exists public.plays (
  id           uuid primary key default gen_random_uuid(),
  player_id    uuid not null,
  session_id   uuid,
  name         text not null,
  level        int  not null check (level between 1 and 20),
  level_name   text,
  status       text not null check (status in ('win','lose','quit')),
  score        int  default 0,
  correct      int  default 0,
  answered     int  default 0,
  total        int  default 0,
  stars        int  default 0,
  hearts_left  int  default 0,
  best_streak  int  default 0,
  duration_sec int  default 0,
  created_at   timestamptz not null default now()
);

-- 3. Từng câu trả lời (để biết câu nào khó)
create table if not exists public.answers (
  id          bigint generated always as identity primary key,
  player_id   uuid not null,
  session_id  uuid,
  name        text,
  level       int,
  q_index     int,
  q_type      text,
  q_text      text,
  correct     boolean,
  created_at  timestamptz not null default now()
);

-- 4. Danh sách email được xem trang quản trị
create table if not exists public.admins (email text primary key);

create index if not exists plays_player_idx   on public.plays (player_id);
create index if not exists plays_created_idx  on public.plays (created_at desc);
create index if not exists answers_level_idx  on public.answers (level, q_index);
create index if not exists sessions_player_idx on public.sessions (player_id);

-- Bảo mật: học viên chỉ được GHI, không đọc được dữ liệu của ai.
-- Chỉ tài khoản có email trong bảng admins mới đọc / xoá được.
alter table public.sessions enable row level security;
alter table public.plays    enable row level security;
alter table public.answers  enable row level security;
alter table public.admins   enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

drop policy if exists "players insert sessions" on public.sessions;
drop policy if exists "players insert plays"    on public.plays;
drop policy if exists "players insert answers"  on public.answers;
drop policy if exists "admin read sessions"     on public.sessions;
drop policy if exists "admin read plays"        on public.plays;
drop policy if exists "admin read answers"      on public.answers;
drop policy if exists "admin delete sessions"   on public.sessions;
drop policy if exists "admin delete plays"      on public.plays;
drop policy if exists "admin delete answers"    on public.answers;

create policy "players insert sessions" on public.sessions for insert to anon, authenticated with check (true);
create policy "players insert plays"    on public.plays    for insert to anon, authenticated with check (true);
create policy "players insert answers"  on public.answers  for insert to anon, authenticated with check (true);

create policy "admin read sessions" on public.sessions for select to authenticated using (public.is_admin());
create policy "admin read plays"    on public.plays    for select to authenticated using (public.is_admin());
create policy "admin read answers"  on public.answers  for select to authenticated using (public.is_admin());

create policy "admin delete sessions" on public.sessions for delete to authenticated using (public.is_admin());
create policy "admin delete plays"    on public.plays    for delete to authenticated using (public.is_admin());
create policy "admin delete answers"  on public.answers  for delete to authenticated using (public.is_admin());

grant insert on public.sessions, public.plays, public.answers to anon;
grant select, insert, delete on public.sessions, public.plays, public.answers to authenticated;

-- SỬA EMAIL Ở ĐÂY thành email tài khoản quản trị (tạo ở Authentication -> Users)
insert into public.admins (email) values ('shitofname30081999@gmail.com') on conflict do nothing;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 5. Bộ câu hỏi: mỗi môi trường (main, dev) có 1 bản nháp và 1 bản publish
create table if not exists public.question_bank (
  id text primary key check (id ~ '^[a-z0-9_-]+:(draft|published)$'),
  data jsonb not null, updated_at timestamptz not null default now(), updated_by text);
create table if not exists public.question_bank_versions (
  id bigint generated always as identity primary key, env text not null, data jsonb not null,
  note text, created_at timestamptz not null default now(), created_by text);
alter table public.question_bank enable row level security;
alter table public.question_bank_versions enable row level security;
create policy "anyone read published bank" on public.question_bank for select to anon, authenticated using (id like '%:published');
create policy "admin read bank" on public.question_bank for select to authenticated using (public.is_admin());
create policy "admin write bank" on public.question_bank for insert to authenticated with check (public.is_admin());
create policy "admin update bank" on public.question_bank for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin delete bank" on public.question_bank for delete to authenticated using (public.is_admin());
create policy "admin read versions" on public.question_bank_versions for select to authenticated using (public.is_admin());
create policy "admin add versions" on public.question_bank_versions for insert to authenticated with check (public.is_admin());
grant select on public.question_bank to anon;
grant select, insert, update, delete on public.question_bank to authenticated;
grant select, insert on public.question_bank_versions to authenticated;

-- 6. Lượt chơi theo giáo trình
alter table public.plays add column if not exists course text;
alter table public.answers add column if not exists course text;
