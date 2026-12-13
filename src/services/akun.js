import { supabase } from '../lib/supabase'

// Daftar semua akun login beserta perannya (fungsi daftar_akun di database, khusus Super Admin).
export async function ambilAkun() {
  const { data, error } = await supabase.rpc('daftar_akun')
  if (error) throw error
  return data
}

// Membuat, mengubah password, dan menghapus akun login butuh hak khusus yang tidak boleh ada di browser,
// jadi dikerjakan oleh Edge Function `kelola-admin`. Jika fungsi itu belum terpasang, pengubahan nama dan
// peran serta pencabutan peran tetap bisa dilakukan langsung lewat tabel profiles (cadangan di bawah).
class FungsiTidakTersedia extends Error {}

async function panggil(body) {
  const { data, error } = await supabase.functions.invoke('kelola-admin', { body })
  if (error) {
    const status = error.context?.status
    if (error.name === 'FunctionsFetchError' || status === 404 || status === 401) throw new FungsiTidakTersedia()
    let pesan = 'Permintaan gagal. Coba lagi.'
    try { const j = await error.context.json(); if (j?.error) pesan = j.error } catch { /* pakai pesan bawaan */ }
    throw new Error(pesan)
  }
  if (data?.error) throw new Error(data.error)
  return data
}

// Pengaman untuk jalur cadangan: tidak boleh menurunkan diri sendiri, dan harus selalu ada satu Super Admin.
async function jagaSuper(id, roleBaru) {
  const { data: sesi } = await supabase.auth.getUser()
  if (id === sesi.user.id && roleBaru !== 'super') throw new Error('Kamu tidak bisa menurunkan perananmu sendiri.')
  const { data: target } = await supabase.from('profiles').select('role').eq('id', id).maybeSingle()
  if (target?.role === 'super' && roleBaru !== 'super') {
    const { count } = await supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'super')
    if ((count ?? 0) <= 1) throw new Error('Harus ada minimal satu Super Admin.')
  }
}

export async function buatAkun(f) {
  try { return await panggil({ aksi: 'buat', ...f }) }
  catch (e) {
    if (!(e instanceof FungsiTidakTersedia)) throw e
    throw new Error('Membuat akun login butuh fungsi kelola-admin yang belum terpasang. Sementara, buat akunnya di Supabase (Authentication, Users, Add user, centang Auto Confirm User), lalu klik "Beri peran" pada akun itu di daftar ini.')
  }
}

export async function ubahAkun(f) {
  try { return await panggil({ aksi: 'ubah', ...f }) }
  catch (e) {
    if (!(e instanceof FungsiTidakTersedia)) throw e
    if (f.password) throw new Error('Mengganti password orang lain butuh fungsi kelola-admin yang belum terpasang. Atur lewat Supabase: Authentication, Users.')
    await jagaSuper(f.id, f.role)
    const { error } = await supabase.from('profiles').upsert({ id: f.id, nama: f.nama, role: f.role })
    if (error) throw new Error('Perubahan gagal disimpan.')
    return { ok: true, langsung: true }
  }
}

export async function hapusAkun(id) {
  try { return await panggil({ aksi: 'hapus', id }) }
  catch (e) {
    if (!(e instanceof FungsiTidakTersedia)) throw e
    await jagaSuper(id, null)
    const { error } = await supabase.from('profiles').delete().eq('id', id)
    if (error) throw new Error('Peran gagal dicabut.')
    return { ok: true, langsung: true } // akun login tetap ada, hanya perannya yang dicabut
  }
}
