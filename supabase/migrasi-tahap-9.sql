-- ========== Penyimpanan foto (bucket publik, maksimal 5 MB per berkas) ==========
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('konten', 'konten', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;

drop policy if exists "konten super unggah" on storage.objects;
create policy "konten super unggah" on storage.objects
  for insert to authenticated with check (bucket_id = 'konten' and public.app_role() = 'super');
drop policy if exists "konten super ubah" on storage.objects;
create policy "konten super ubah" on storage.objects
  for update to authenticated
  using (bucket_id = 'konten' and public.app_role() = 'super')
  with check (bucket_id = 'konten' and public.app_role() = 'super');
drop policy if exists "konten super hapus" on storage.objects;
create policy "konten super hapus" on storage.objects
  for delete to authenticated using (bucket_id = 'konten' and public.app_role() = 'super');

-- ========== Tabel ==========
create table if not exists slide_beranda (
  id bigserial primary key,
  foto_url text not null,
  path text not null,
  caption text check (char_length(caption) <= 120),
  urutan int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists kontak (
  id bigserial primary key,
  label text not null check (char_length(label) between 1 and 40),
  teks text not null check (char_length(teks) between 1 and 80),
  -- hanya tautan aman (mencegah javascript: pada tautan di footer)
  href text not null check (href ~* '^(https?://|mailto:|tel:)'),
  urutan int not null default 0
);

create table if not exists konten (
  kunci text primary key,
  nilai jsonb not null,
  diubah timestamptz not null default now()
);

create table if not exists pengurus (
  id bigserial primary key,
  grup text not null,                                   -- presiden, wakil, sekretaris, bendahara, atau slug kementerian
  peran text not null check (peran in ('kepala', 'anggota')),
  nama text not null check (char_length(nama) between 2 and 80),
  jabatan text check (char_length(jabatan) <= 60),
  foto_url text,
  foto_path text,
  urutan int not null default 0
);
create unique index if not exists pengurus_satu_kepala on pengurus (grup) where peran = 'kepala';

-- ========== Aturan akses: semua orang boleh membaca, hanya Super Admin yang boleh mengubah ==========
alter table slide_beranda enable row level security;
alter table kontak enable row level security;
alter table konten enable row level security;
alter table pengurus enable row level security;

drop policy if exists "baca publik" on slide_beranda;
create policy "baca publik" on slide_beranda for select to anon, authenticated using (true);
drop policy if exists "super kelola" on slide_beranda;
create policy "super kelola" on slide_beranda for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

drop policy if exists "baca publik" on kontak;
create policy "baca publik" on kontak for select to anon, authenticated using (true);
drop policy if exists "super kelola" on kontak;
create policy "super kelola" on kontak for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

drop policy if exists "baca publik" on konten;
create policy "baca publik" on konten for select to anon, authenticated using (true);
drop policy if exists "super kelola" on konten;
create policy "super kelola" on konten for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

drop policy if exists "baca publik" on pengurus;
create policy "baca publik" on pengurus for select to anon, authenticated using (true);
drop policy if exists "super kelola" on pengurus;
create policy "super kelola" on pengurus for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

-- ========== Hak akses dasar ke Data API ==========
grant select on slide_beranda, kontak, konten, pengurus to anon, authenticated;
grant insert, update, delete on slide_beranda, kontak, konten, pengurus to authenticated;
grant usage on sequence slide_beranda_id_seq, kontak_id_seq, pengurus_id_seq to authenticated;
