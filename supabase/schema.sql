-- BEM UHN: skema database tahap Supabase (aspirasi dan akun admin)
-- Jalankan di Supabase: SQL Editor > New query > tempel semua > Run.

-- ========== Tabel ==========
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  nama text not null,
  role text not null check (role in ('super', 'aspirasi')),
  created_at timestamptz not null default now()
);

create table aspirations (
  id bigserial primary key,
  kategori text not null check (char_length(kategori) <= 60),
  judul text not null check (char_length(judul) between 3 and 120),
  isi text not null check (char_length(isi) between 15 and 2000),
  anon boolean not null default true,
  nama text,
  nim text,
  email text,
  status text not null default 'Baru' check (status in ('Baru', 'Dibaca', 'Ditindaklanjuti', 'Selesai')),
  tanggapan text,
  publik boolean not null default false,
  ditanggapi_oleh uuid references profiles (id) on delete set null,
  ditanggapi_pada timestamptz,
  created_at timestamptz not null default now(),
  -- Jika anonim, identitas tidak boleh tersimpan sama sekali.
  constraint anon_tanpa_identitas check (not anon or (nama is null and nim is null and email is null)),
  -- Aspirasi hanya bisa tampil publik jika sudah ada tanggapan.
  constraint publik_butuh_tanggapan check (not publik or tanggapan is not null)
);

create index aspirations_status_idx on aspirations (status, created_at desc);

-- ========== Fungsi peran ==========
create function app_role() returns text
language sql stable security definer set search_path = public
as $$ select role from profiles where id = auth.uid() $$;

-- ========== Row Level Security ==========
alter table profiles enable row level security;
alter table aspirations enable row level security;

create policy "lihat profil sendiri" on profiles
  for select to authenticated using (id = auth.uid() or app_role() = 'super');
create policy "super kelola profil" on profiles
  for all to authenticated using (app_role() = 'super') with check (app_role() = 'super');

-- Siapa pun boleh mengirim aspirasi baru, tetapi tidak boleh mengisi kolom tanggapan atau status.
create policy "publik kirim aspirasi" on aspirations
  for insert to anon, authenticated
  with check (status = 'Baru' and tanggapan is null and publik = false
              and ditanggapi_oleh is null and ditanggapi_pada is null);
create policy "admin baca aspirasi" on aspirations
  for select to authenticated using (app_role() in ('super', 'aspirasi'));
create policy "admin ubah aspirasi" on aspirations
  for update to authenticated
  using (app_role() in ('super', 'aspirasi')) with check (app_role() in ('super', 'aspirasi'));

create policy "admin hapus aspirasi" on aspirations
  for delete to authenticated using (app_role() in ('super', 'aspirasi'));

-- ========== Hak akses kolom (lapisan pengaman tambahan) ==========
revoke all on aspirations from anon, authenticated;
grant insert (kategori, judul, isi, anon, nama, nim, email) on aspirations to anon, authenticated;
grant usage on sequence aspirations_id_seq to anon, authenticated;
grant select on aspirations to authenticated;
-- Admin boleh mengubah dan menghapus aspirasi (RLS di atas membatasi hanya untuk peran admin).
grant update (kategori, judul, isi, anon, nama, nim, email,
                   status, tanggapan, publik, ditanggapi_oleh, ditanggapi_pada) on aspirations to authenticated;
grant delete on aspirations to authenticated;

-- ========== Tampilan publik: hanya aspirasi yang ditanggapi dan ditandai publik, tanpa identitas ==========
create view aspirasi_publik as
  select id, kategori, judul, isi, tanggapan, ditanggapi_pada
  from aspirations
  where publik and tanggapan is not null;
grant select on aspirasi_publik to anon, authenticated;

-- ========== Daftar akun login untuk Super Admin (termasuk yang belum diberi peran) ==========
create function daftar_akun()
returns table (id uuid, email text, nama text, role text, dibuat timestamptz)
language sql security definer set search_path = public, auth
as $$
  select u.id, u.email::text, p.nama, p.role, u.created_at
  from auth.users u
  left join public.profiles p on p.id = u.id
  where public.app_role() = 'super'
  order by u.created_at
$$;
revoke all on function daftar_akun() from public, anon;
grant execute on function daftar_akun() to authenticated;

-- ========== Hak akses dasar ke Data API ==========
-- Proyek Supabase baru tidak selalu memberi hak akses otomatis ke tabel baru, jadi ditulis eksplisit.
-- Siapa boleh membaca atau mengubah baris tetap diatur oleh RLS di atas.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on profiles to authenticated;

-- ========== Kelola Konten (tahap 9) ==========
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

-- ========== Program kerja dan info kelompok (tahap 10) ==========
create table if not exists kelompok (
  grup text primary key,                                   -- presiden, wakil, sekretaris, bendahara, atau slug kementerian
  ringkas text check (char_length(ringkas) <= 400),
  jobdesk text[] check (cardinality(jobdesk) <= 10)
);

create table if not exists proker (
  id bigserial primary key,
  grup text not null,
  judul text not null check (char_length(judul) between 3 and 120),
  status text not null default 'Perencanaan' check (status in ('Perencanaan', 'Berjalan', 'Selesai')),
  waktu text check (char_length(waktu) <= 40),
  keterangan text check (char_length(keterangan) <= 300),
  urutan int not null default 0
);
create index if not exists proker_grup_idx on proker (grup, urutan);

-- Kelompok yang sudah punya data pengurus ditandai sebagai "sudah diisi data asli".
insert into kelompok (grup) select distinct grup from pengurus on conflict do nothing;

alter table kelompok enable row level security;
alter table proker enable row level security;

drop policy if exists "baca publik" on kelompok;
create policy "baca publik" on kelompok for select to anon, authenticated using (true);
drop policy if exists "super kelola" on kelompok;
create policy "super kelola" on kelompok for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

drop policy if exists "baca publik" on proker;
create policy "baca publik" on proker for select to anon, authenticated using (true);
drop policy if exists "super kelola" on proker;
create policy "super kelola" on proker for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');

grant select on kelompok, proker to anon, authenticated;
grant insert, update, delete on kelompok, proker to authenticated;
grant usage on sequence proker_id_seq to authenticated;


-- ========== Membuat Super Admin pertama ==========
-- 1) Supabase > Authentication > Users > Add user (isi email dan password, centang Auto Confirm User).
-- 2) Jalankan perintah ini setelah mengganti email dan nama:
--
-- insert into profiles (id, nama, role)
-- select id, 'Nama Kamu', 'super' from auth.users where email = 'emailkamu@example.com';
