import { supabase } from '../lib/supabase'
import { bersihkan } from '../lib/cache'
import { kompres } from '../utils/gambar'

const BUCKET = 'konten'
const cek = (hasil) => { if (hasil.error) throw hasil.error; return hasil.data }

// ---------- foto (Supabase Storage) ----------
async function unggah(file, folder, maxLebar) {
  const blob = await kompres(file, maxLebar)
  const path = `${folder}/${crypto.randomUUID()}.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`
  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, { contentType: blob.type, cacheControl: '31536000' })
  if (error) throw error
  return { url: supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl, path }
}
const hapusBerkas = async (path) => { if (path) await supabase.storage.from(BUCKET).remove([path]) }

// Menulis urutan 0, 1, 2, ... sesuai susunan daftar.
async function urutkan(tabel, daftar, kunci) {
  const hasil = await Promise.all(daftar.map((r, i) => supabase.from(tabel).update({ urutan: i }).eq('id', r.id)))
  const gagal = hasil.find((h) => h.error)
  if (gagal) throw gagal.error
  bersihkan(kunci)
}

// ---------- slide Beranda ----------
export const ambilSlide = async () =>
  cek(await supabase.from('slide_beranda').select('*').order('urutan').order('id'))

export async function tambahSlide(file, caption, urutan) {
  const { url, path } = await unggah(file, 'slide', 1800)
  const { error } = await supabase.from('slide_beranda').insert({ foto_url: url, path, caption: caption || null, urutan })
  if (error) { await hapusBerkas(path); throw error }
  bersihkan('slide')
}
export async function ubahCaptionSlide(id, caption) {
  cek(await supabase.from('slide_beranda').update({ caption: caption || null }).eq('id', id))
  bersihkan('slide')
}
export async function hapusSlide(row) {
  cek(await supabase.from('slide_beranda').delete().eq('id', row.id))
  await hapusBerkas(row.path)
  bersihkan('slide')
}
export const urutkanSlide = (daftar) => urutkan('slide_beranda', daftar, 'slide')

// ---------- kontak ----------
export const ambilKontak = async () =>
  cek(await supabase.from('kontak').select('*').order('urutan').order('id'))

export async function tambahKontak(k) {
  cek(await supabase.from('kontak').insert({ label: k.label, teks: k.teks, href: k.href, urutan: k.urutan }))
  bersihkan('kontak')
}
export async function ubahKontak(id, k) {
  cek(await supabase.from('kontak').update({ label: k.label, teks: k.teks, href: k.href }).eq('id', id))
  bersihkan('kontak')
}
export async function hapusKontak(id) {
  cek(await supabase.from('kontak').delete().eq('id', id))
  bersihkan('kontak')
}
export const urutkanKontak = (daftar) => urutkan('kontak', daftar, 'kontak')
export async function isiKontakContoh(daftar) {
  cek(await supabase.from('kontak').insert(daftar.map((k, i) => ({ label: k.label, teks: k.teks, href: k.href, urutan: i }))))
  bersihkan('kontak')
}

// ---------- makna logo kabinet ----------
export async function ambilKabinet() {
  const { data, error } = await supabase.from('konten').select('nilai').eq('kunci', 'kabinet').maybeSingle()
  if (error) throw error
  return data?.nilai ?? null
}
export async function simpanKabinet(nilai) {
  cek(await supabase.from('konten').upsert({ kunci: 'kabinet', nilai, diubah: new Date().toISOString() }))
  bersihkan('kabinet')
}

// ---------- pengurus (nama dan foto) ----------
export const ambilPengurus = async () =>
  cek(await supabase.from('pengurus').select('*').order('grup').order('urutan').order('id'))

export async function tambahPengurus({ grup, peran, nama, jabatan, urutan, file }) {
  await pastikanKelompok(grup)
  const foto = file ? await unggah(file, 'pengurus', 640) : null
  const { error } = await supabase.from('pengurus').insert({
    grup, peran, nama, jabatan: jabatan || null, urutan, foto_url: foto?.url ?? null, foto_path: foto?.path ?? null,
  })
  if (error) { await hapusBerkas(foto?.path); throw error }
  bersihkan('struktur')
}

export async function ubahPengurus(row, { nama, jabatan, file, hapusFoto }) {
  const patch = { nama, jabatan: jabatan || null }
  const baru = file ? await unggah(file, 'pengurus', 640) : null
  if (baru) { patch.foto_url = baru.url; patch.foto_path = baru.path }
  else if (hapusFoto) { patch.foto_url = null; patch.foto_path = null }
  const { error } = await supabase.from('pengurus').update(patch).eq('id', row.id)
  if (error) { await hapusBerkas(baru?.path); throw error }
  if (baru || hapusFoto) await hapusBerkas(row.foto_path)
  bersihkan('struktur')
}

export async function hapusPengurus(row) {
  cek(await supabase.from('pengurus').delete().eq('id', row.id))
  await hapusBerkas(row.foto_path)
  bersihkan('struktur')
}

// ---------- kepengurusan lengkap: info kelompok dan program kerja ----------
// Sebuah kelompok dianggap "sudah diisi data asli" jika punya baris di tabel kelompok.
// Sejak itu, situs memakai data database untuk kelompok tersebut dan mengabaikan data contoh di kode.
async function pastikanKelompok(grup) {
  cek(await supabase.from('kelompok').upsert({ grup }, { onConflict: 'grup', ignoreDuplicates: true }))
}

export async function ambilStruktur() {
  const [p, k, r] = await Promise.all([
    supabase.from('pengurus').select('*').order('urutan').order('id'),
    supabase.from('kelompok').select('*'),
    supabase.from('proker').select('*').order('urutan').order('id'),
  ])
  return { pengurus: cek(p), kelompok: cek(k), proker: cek(r) }
}

// Ringkasan dan tugas disimpan terpisah; upsert hanya mengubah kolom yang dikirim.
export async function simpanRingkas(grup, ringkas) {
  cek(await supabase.from('kelompok').upsert({ grup, ringkas: ringkas || null }))
  bersihkan('struktur')
}
export async function simpanTugas(grup, jobdesk) {
  cek(await supabase.from('kelompok').upsert({ grup, jobdesk: jobdesk.length ? jobdesk : null }))
  bersihkan('struktur')
}

export async function tambahProker({ grup, judul, status, waktu, keterangan, urutan }) {
  await pastikanKelompok(grup)
  cek(await supabase.from('proker').insert({ grup, judul, status, waktu: waktu || null, keterangan: keterangan || null, urutan }))
  bersihkan('struktur')
}
export async function ubahProker(id, { judul, status, waktu, keterangan }) {
  cek(await supabase.from('proker').update({ judul, status, waktu: waktu || null, keterangan: keterangan || null }).eq('id', id))
  bersihkan('struktur')
}
export async function hapusProker(id) {
  cek(await supabase.from('proker').delete().eq('id', id))
  bersihkan('struktur')
}
export const urutkanProker = (daftar) => urutkan('proker', daftar, 'struktur')

// ---------- tentang, visi, dan misi ----------
export async function ambilProfil() {
  const { data, error } = await supabase.from('konten').select('nilai').eq('kunci', 'profil').maybeSingle()
  if (error) throw error
  return data?.nilai ?? null
}
export async function simpanProfil(nilai) {
  cek(await supabase.from('konten').upsert({ kunci: 'profil', nilai, diubah: new Date().toISOString() }))
  bersihkan('profil')
}

// ---------- gambar logo (BEM dan Kabinet) ----------
export async function ambilLogo() {
  const { data, error } = await supabase.from('konten').select('nilai').eq('kunci', 'logo').maybeSingle()
  if (error) throw error
  return data?.nilai ?? null
}
async function tulisLogo(nilai) {
  cek(await supabase.from('konten').upsert({ kunci: 'logo', nilai, diubah: new Date().toISOString() }))
  bersihkan('logo')
}
// jenis: 'bem' atau 'kabinet'. `lama` = nilai logo yang tersimpan saat ini.
export async function simpanLogo(jenis, file, lama) {
  const baru = await unggah(file, 'logo', 800)
  const nilai = { ...(lama ?? {}), [jenis]: { url: baru.url, path: baru.path } }
  try { await tulisLogo(nilai) } catch (e) { await hapusBerkas(baru.path); throw e }
  await hapusBerkas(lama?.[jenis]?.path)
  return nilai
}
export async function hapusLogo(jenis, lama) {
  const nilai = { ...(lama ?? {}) }
  delete nilai[jenis]
  await tulisLogo(nilai)
  await hapusBerkas(lama?.[jenis]?.path)
  return nilai
}
