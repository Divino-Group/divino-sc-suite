-- ============================================================
-- Divino SC Suite — Supabase schema
-- Jalankan ini SEKALI di: Supabase Dashboard -> SQL Editor -> New query -> Run
--
-- Model penyimpanan: seluruh data aplikasi (staff, config, KPI bulanan,
-- akun user) disimpan sebagai SATU baris JSON. Aplikasi membaca/menulis
-- baris ini setiap kali ada perubahan.
-- ============================================================

-- 1) Tabel penyimpan data
create table if not exists public.app_state (
  id         text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 2) Aktifkan Row Level Security
alter table public.app_state enable row level security;

-- 3) Kebijakan akses.
--    Mode ini ("Sinkron cloud cepat") mengizinkan siapa pun yang memakai
--    kunci anon (yaitu siapa pun yang membuka situsnya) untuk membaca &
--    menulis baris ini. Ini SENGAJA — cocok untuk tools internal yang
--    link-nya dijaga privat. Lihat SUPABASE_SETUP.md soal keamanannya.
drop policy if exists "divino read"  on public.app_state;
drop policy if exists "divino write" on public.app_state;

create policy "divino read"
  on public.app_state
  for select
  to anon, authenticated
  using (true);

create policy "divino write"
  on public.app_state
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- Selesai. Aplikasi akan otomatis membuat baris datanya saat pertama kali dibuka.
