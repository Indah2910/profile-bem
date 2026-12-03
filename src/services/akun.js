import { supabase } from '../lib/supabase'

// Daftar semua akun login beserta perannya (khusus Super Admin, lewat fungsi daftar_akun di database).
export async function ambilAkun() {
  const { data, error } = await supabase.rpc('daftar_akun')
  if (error) throw error
  return data
}

export async function simpanPeran({ id, nama, role }) {
  const { error } = await supabase.from('profiles').upsert({ id, nama, role })
  if (error) throw error
}

export async function cabutPeran(id) {
  const { error } = await supabase.from('profiles').delete().eq('id', id)
  if (error) throw error
}
