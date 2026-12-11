-- 1) Peran: akun lama berperan keuangan atau sekretaris diturunkan menjadi aspirasi.
update profiles set role = 'aspirasi' where role in ('keuangan', 'sekretaris');
alter table profiles drop constraint if exists profiles_role_check;
alter table profiles add constraint profiles_role_check check (role in ('super', 'aspirasi'));

-- 2) Admin boleh mengedit isi aspirasi
grant update (kategori, judul, isi, anon, nama, nim, email) on aspirations to authenticated;

-- 3) Admin boleh menghapus aspirasi
drop policy if exists "admin hapus aspirasi" on aspirations;
create policy "admin hapus aspirasi" on aspirations
  for delete to authenticated using (app_role() in ('super', 'aspirasi'));
grant delete on aspirations to authenticated;
