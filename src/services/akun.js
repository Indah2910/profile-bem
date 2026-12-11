import { supabase } from '../lib/supabase'

// Daftar semua akun login beserta perannya (fungsi daftar_akun di database, khusus Super Admin).
export async function ambilAkun() {
  const { data, error } = await supabase.rpc('daftar_akun')
  if (error) throw error
  return data
}

// Membuat, mengubah, dan menghapus akun butuh hak khusus yang tidak boleh ada di browser.
// Karena itu dikerjakan oleh Edge Function `kelola-admin` di server Supabase.
async function panggil(body) {
  const { data, error } = await supabase.functions.invoke('kelola-admin', { body })
  if (error) {
    let pesan = 'Permintaan gagal. Pastikan fungsi kelola-admin sudah dipasang di Supabase.'
    try {
      const j = await error.context.json()
      if (j?.error) pesan = j.error
    } catch { /* pakai pesan bawaan */ }
    throw new Error(pesan)
  }
  if (data?.error) throw new Error(data.error)
  return data
}

export const buatAkun = (f) => panggil({ aksi: 'buat', ...f })
export const ubahAkun = (f) => panggil({ aksi: 'ubah', ...f })
export const hapusAkun = (id) => panggil({ aksi: 'hapus', id })
