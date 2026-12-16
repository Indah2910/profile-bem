create table if not exists berita_acara (
  id uuid primary key default gen_random_uuid(),
  judul text not null check (char_length(judul) between 3 and 160),
  deskripsi text not null check (char_length(deskripsi) between 10 and 10000),
  foto_sampul text not null unique,               -- path di bucket, bukan URL penuh
  tanggal_pelaksanaan date not null,
  unit_pelaksana text not null check (char_length(unit_pelaksana) between 1 and 80), -- sama dengan kolom "grup"
  tempat text not null check (char_length(tempat) between 2 and 160),
  tahun integer generated always as (extract(year from tanggal_pelaksanaan)::int) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists berita_acara_foto (
  id uuid primary key default gen_random_uuid(),
  berita_acara_id uuid not null references berita_acara (id) on delete cascade,
  foto_url text not null unique,                  -- path di bucket
  urutan integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists berita_acara_tanggal_idx on berita_acara (tanggal_pelaksanaan desc);
create index if not exists berita_acara_filter_idx on berita_acara (unit_pelaksana, tahun);
create index if not exists berita_acara_foto_idx on berita_acara_foto (berita_acara_id, urutan);

-- ========== updated_at otomatis ==========
create or replace function set_updated_at_berita_acara() returns trigger
language plpgsql set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists berita_acara_updated_at on berita_acara;
create trigger berita_acara_updated_at before update on berita_acara
  for each row execute function set_updated_at_berita_acara();

-- ========== Row Level Security ==========
alter table berita_acara enable row level security;
alter table berita_acara_foto enable row level security;

drop policy if exists "baca publik" on berita_acara;
create policy "baca publik" on berita_acara for select to anon, authenticated using (true);
drop policy if exists "super kelola" on berita_acara;
create policy "super kelola" on berita_acara for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

drop policy if exists "baca publik" on berita_acara_foto;
create policy "baca publik" on berita_acara_foto for select to anon, authenticated using (true);
drop policy if exists "super kelola" on berita_acara_foto;
create policy "super kelola" on berita_acara_foto for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

grant select on berita_acara, berita_acara_foto to anon, authenticated;
grant insert, update, delete on berita_acara, berita_acara_foto to authenticated;

-- ========== Storage (bucket publik, maksimal 5 MB per berkas) ==========
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('berita-acara', 'berita-acara', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

-- Benar jika path masih dipakai berita acara mana pun.
create or replace function foto_berita_dipakai(p text) returns boolean
language sql stable set search_path = public
as $$
  select exists (select 1 from berita_acara where foto_sampul = p)
      or exists (select 1 from berita_acara_foto where foto_url = p)
$$;

drop policy if exists "berita super unggah" on storage.objects;
create policy "berita super unggah" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'berita-acara' and public.app_role() = 'super');

-- Izin SELECT diperlukan agar penghapusan lewat supabase.storage.remove() berjalan.
drop policy if exists "berita super lihat" on storage.objects;
create policy "berita super lihat" on storage.objects
  for select to authenticated
  using (bucket_id = 'berita-acara' and public.app_role() = 'super');

-- Berkas hanya bisa dihapus jika sudah tidak dirujuk database.
drop policy if exists "berita super hapus" on storage.objects;
create policy "berita super hapus" on storage.objects
  for delete to authenticated
  using (bucket_id = 'berita-acara' and public.app_role() = 'super'
         and not public.foto_berita_dipakai(name));

notify pgrst, 'reload schema';