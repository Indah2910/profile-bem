create table if not exists faq (
  id bigserial primary key,
  kategori text not null check (char_length(kategori) between 2 and 40),
  pertanyaan text not null unique check (char_length(pertanyaan) between 5 and 160),
  jawaban text not null check (char_length(jawaban) between 2 and 2000),
  kata_kunci text[] not null default '{}',
  urutan int not null default 0
);
alter table faq enable row level security;
drop policy if exists "baca publik" on faq;
create policy "baca publik" on faq for select to anon, authenticated using (true);
drop policy if exists "super kelola" on faq;
create policy "super kelola" on faq for all to authenticated
  using (public.app_role() = 'super') with check (public.app_role() = 'super');
grant select on faq to anon, authenticated;
grant insert, update, delete on faq to authenticated;
grant usage on sequence faq_id_seq to authenticated;

insert into faq (kategori, pertanyaan, jawaban, kata_kunci, urutan) values
('Aspirasi', 'Bagaimana cara menyampaikan aspirasi?', 'Buka menu Aspirasi, pilih kategori, tulis judul dan isi, lalu kirim.', '{aspirasi,saran,keluhan,masukan,kirim}', 1),
('Aspirasi', 'Apakah aspirasi bisa dikirim secara anonim?', 'Bisa. Jika memilih anonim, nama, NIM, dan email tidak disimpan.', '{anonim,rahasia,identitas}', 2),
('Tentang BEM', 'Di mana melihat dokumentasi kegiatan?', 'Buka menu Berita Acara untuk melihat arsip kegiatan.', '{dokumentasi,berita,acara,foto,arsip}', 3),
('Tentang BEM', 'Bagaimana cara menghubungi BEM?', 'Email bemharkatnegeri@gmail.com atau Instagram @bem_kmharkatnegeri.', '{kontak,hubungi,email,instagram}', 4)
on conflict (pertanyaan) do nothing;
notify pgrst, 'reload schema';
