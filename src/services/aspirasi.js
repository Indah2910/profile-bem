import { supabase } from '../lib/supabase'

// Dipanggil dari halaman publik. Identitas hanya dikirim jika pengirim tidak anonim.
export async function kirimAspirasi(f) {
  const { error } = await supabase.from('aspirations').insert({
    kategori: f.kategori,
    judul: f.judul.trim(),
    isi: f.isi.trim(),
    anon: f.anon,
    nama: f.anon ? null : f.nama.trim() || null,
    nim: f.anon ? null : f.nim.trim() || null,
    email: f.anon ? null : f.email.trim() || null,
  })
  if (error) throw error
}

// Aspirasi yang sudah ditanggapi dan ditandai publik oleh admin (tanpa identitas, lewat view).
export async function ambilTerjawab() {
  const { data, error } = await supabase
    .from('aspirasi_publik').select('*').order('ditanggapi_pada', { ascending: false }).limit(6)
  if (error) throw error
  return data
}

// Khusus admin aspirasi dan super admin.
export async function ambilSemua() {
  const { data, error } = await supabase
    .from('aspirations').select('*').order('created_at', { ascending: false }).limit(500)
  if (error) throw error
  return data
}

export async function perbaruiAspirasi(id, { status, tanggapan, publik, userId }) {
  const ada = Boolean(tanggapan.trim())
  const { data, error } = await supabase
    .from('aspirations')
    .update({
      status,
      tanggapan: ada ? tanggapan.trim() : null,
      publik: ada && publik,
      ditanggapi_oleh: ada ? userId : null,
      ditanggapi_pada: ada ? new Date().toISOString() : null,
    })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

// Admin: mengubah isi aspirasi (kategori, judul, isi, dan identitas pengirim).
export async function ubahIsiAspirasi(id, f) {
  const { data, error } = await supabase
    .from('aspirations')
    .update({
      kategori: f.kategori,
      judul: f.judul.trim(),
      isi: f.isi.trim(),
      anon: f.anon,
      nama: f.anon ? null : f.nama?.trim() || null,
      nim: f.anon ? null : f.nim?.trim() || null,
      email: f.anon ? null : f.email?.trim() || null,
    })
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

// Admin: menghapus aspirasi secara permanen.
export async function hapusAspirasi(id) {
  const { error } = await supabase.from('aspirations').delete().eq('id', id)
  if (error) throw error
}
