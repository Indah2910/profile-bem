-- ========== Tabel ==========
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  nama text not null,
  role text not null check (role in ('super', 'aspirasi', 'keuangan', 'sekretaris')),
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

-- ========== Hak akses kolom (lapisan pengaman tambahan) ==========
revoke all on aspirations from anon, authenticated;
grant insert (kategori, judul, isi, anon, nama, nim, email) on aspirations to anon, authenticated;
grant usage on sequence aspirations_id_seq to anon, authenticated;
grant select on aspirations to authenticated;
-- Admin hanya boleh mengubah kolom tindak lanjut, bukan isi atau identitas pengirim.
grant update (status, tanggapan, publik, ditanggapi_oleh, ditanggapi_pada) on aspirations to authenticated;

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
