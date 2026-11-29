-- Kiwify — jalankan SEKALI di Supabase > SQL Editor.
-- Membuat tabel edit bersama (nama & foto lagu/artis/album) dan kolom profil,
-- supaya semuanya terlihat oleh pengguna lain.

-- 1) Edit bersama: nama & foto lagu, artis, album
create table if not exists public.kiwify_meta (
  id         text primary key,            -- "song:<id>", "artist:<kunci>", "album:<kunci>"
  kind       text not null check (kind in ('song','artist','album')),
  key        text not null,
  name       text,
  image      text,                        -- data-URL gambar (sudah dikompres di browser)
  updated_by text,
  updated_at timestamptz default now()
);

-- Hak akses tabel untuk role yang dipakai aplikasi (tanpa ini muncul "permission denied")
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.kiwify_meta to anon, authenticated;

alter table public.kiwify_meta enable row level security;

drop policy if exists "kiwify_meta_read"   on public.kiwify_meta;
drop policy if exists "kiwify_meta_insert" on public.kiwify_meta;
drop policy if exists "kiwify_meta_update" on public.kiwify_meta;
drop policy if exists "kiwify_meta_delete" on public.kiwify_meta;
create policy "kiwify_meta_read"   on public.kiwify_meta for select using (true);
create policy "kiwify_meta_insert" on public.kiwify_meta for insert with check (true);
create policy "kiwify_meta_update" on public.kiwify_meta for update using (true) with check (true);
create policy "kiwify_meta_delete" on public.kiwify_meta for delete using (true);

-- 2) Profil pengguna: bio & foto profil terlihat semua pengguna
alter table public.gelombang_users add column if not exists bio       text default '';
alter table public.gelombang_users add column if not exists avatar    text default '';
alter table public.gelombang_users add column if not exists last_seen timestamptz;

-- Pindahkan profil lama yang tersimpan di state._profile ke kolom baru
update public.gelombang_users
set bio    = coalesce(nullif(bio, ''),    state->'_profile'->>'bio',    ''),
    avatar = coalesce(nullif(avatar, ''), state->'_profile'->>'avatar', '')
where state ? '_profile';

-- Pastikan kolom profil bisa dibaca & ditulis oleh aplikasi
grant select, insert, update on public.gelombang_users to anon, authenticated;

-- 3) Stiker kustom buatan pengguna (dipakai di chat, terlihat penerima)
create table if not exists public.kiwify_stickers (
  id         text primary key,
  owner_id   text not null,
  owner_name text,
  name       text,
  image      text not null,                 -- data-URL webp/png kecil
  created_at timestamptz default now()
);
create index if not exists kiwify_stickers_owner_idx on public.kiwify_stickers(owner_id);
grant select, insert, delete on public.kiwify_stickers to anon, authenticated;
alter table public.kiwify_stickers enable row level security;
drop policy if exists "kiwify_stk_read"   on public.kiwify_stickers;
drop policy if exists "kiwify_stk_insert" on public.kiwify_stickers;
drop policy if exists "kiwify_stk_delete" on public.kiwify_stickers;
create policy "kiwify_stk_read"   on public.kiwify_stickers for select using (true);
create policy "kiwify_stk_insert" on public.kiwify_stickers for insert with check (true);
create policy "kiwify_stk_delete" on public.kiwify_stickers for delete using (true);

-- 4) Hapus pesan untuk semua (hanya pesan milik sendiri, dicek di aplikasi)
grant delete on public.gelombang_messages to anon, authenticated;
drop policy if exists "kiwify_msg_delete" on public.gelombang_messages;
create policy "kiwify_msg_delete" on public.gelombang_messages for delete using (true);


-- 5) Signaling panggilan suara WebRTC (offer, answer, candidate, reject, hangup)
create table if not exists public.call_signals (
  id         bigserial primary key,
  from_id    text not null,
  to_id      text not null,
  signal     jsonb not null,
  created_at timestamptz default now()
);

create index if not exists call_signals_to_id_idx on public.call_signals(to_id, id);

grant usage on schema public to anon, authenticated;
grant select, insert, delete on public.call_signals to anon, authenticated;
grant usage, select on sequence public.call_signals_id_seq to anon, authenticated;

alter table public.call_signals enable row level security;

drop policy if exists "call_signals_read"   on public.call_signals;
drop policy if exists "call_signals_insert" on public.call_signals;
drop policy if exists "call_signals_delete" on public.call_signals;

create policy "call_signals_read"   on public.call_signals for select using (true);
create policy "call_signals_insert" on public.call_signals for insert with check (true);
create policy "call_signals_delete" on public.call_signals for delete using (true);
