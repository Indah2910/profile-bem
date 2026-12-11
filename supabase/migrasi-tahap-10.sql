-- Migrasi tahap 10: program kerja dan info kelompok (ringkasan dan tugas) bisa dikelola dari dashboard.
-- Jalankan sekali di SQL Editor Supabase. Aman dijalankan ulang.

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

notify pgrst, 'reload schema';
