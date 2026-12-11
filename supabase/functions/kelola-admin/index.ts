import { createClient } from 'jsr:@supabase/supabase-js@2'

const ROLES = ['super', 'aspirasi']
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  const balas = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)

    // 1) Pemanggil harus sudah login dan berperan Super Admin.
    const jwt = (req.headers.get('Authorization') ?? '').replace('Bearer ', '')
    const { data: { user } } = await admin.auth.getUser(jwt)
    if (!user) return balas({ error: 'Kamu belum login.' }, 401)
    const { data: saya } = await admin.from('profiles').select('role').eq('id', user.id).maybeSingle()
    if (saya?.role !== 'super') return balas({ error: 'Hanya Super Admin yang boleh mengelola admin.' }, 403)

    const d = await req.json()
    const jumlahSuper = async () =>
      (await admin.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'super')).count ?? 0
    const adalahSuper = async (id: string) =>
      (await admin.from('profiles').select('role').eq('id', id).maybeSingle()).data?.role === 'super'

    // 2) Buat akun baru
    if (d.aksi === 'buat') {
      if (!/^\S+@\S+\.\S+$/.test(d.email ?? '')) return balas({ error: 'Format email belum benar.' }, 400)
      if ((d.password ?? '').length < 8) return balas({ error: 'Password minimal 8 karakter.' }, 400)
      if ((d.nama ?? '').trim().length < 2) return balas({ error: 'Nama minimal 2 karakter.' }, 400)
      if (!ROLES.includes(d.role)) return balas({ error: 'Peran tidak dikenal.' }, 400)

      const { data, error } = await admin.auth.admin.createUser({ email: d.email, password: d.password, email_confirm: true })
      if (error) return balas({ error: error.message }, 400)
      const { error: e2 } = await admin.from('profiles').insert({ id: data.user.id, nama: d.nama.trim(), role: d.role })
      if (e2) {
        await admin.auth.admin.deleteUser(data.user.id) // batalkan agar tidak ada akun tanpa profil
        return balas({ error: 'Akun gagal disimpan.' }, 400)
      }
      return balas({ ok: true, id: data.user.id })
    }

    // 3) Ubah nama, peran, atau password (juga dipakai untuk memberi peran pada akun yang belum punya)
    if (d.aksi === 'ubah') {
      if (!ROLES.includes(d.role) || (d.nama ?? '').trim().length < 2) return balas({ error: 'Nama atau peran tidak valid.' }, 400)
      if (d.id === user.id && d.role !== 'super') return balas({ error: 'Kamu tidak bisa menurunkan perananmu sendiri.' }, 400)
      if (d.role !== 'super' && (await adalahSuper(d.id)) && (await jumlahSuper()) <= 1)
        return balas({ error: 'Harus ada minimal satu Super Admin.' }, 400)
      if (d.password) {
        if (d.password.length < 8) return balas({ error: 'Password minimal 8 karakter.' }, 400)
        const { error } = await admin.auth.admin.updateUserById(d.id, { password: d.password })
        if (error) return balas({ error: error.message }, 400)
      }
      const { error } = await admin.from('profiles').upsert({ id: d.id, nama: d.nama.trim(), role: d.role })
      if (error) return balas({ error: 'Perubahan gagal disimpan.' }, 400)
      return balas({ ok: true })
    }

    // 4) Hapus akun
    if (d.aksi === 'hapus') {
      if (d.id === user.id) return balas({ error: 'Kamu tidak bisa menghapus akunmu sendiri.' }, 400)
      if ((await adalahSuper(d.id)) && (await jumlahSuper()) <= 1)
        return balas({ error: 'Harus ada minimal satu Super Admin.' }, 400)
      const { error } = await admin.auth.admin.deleteUser(d.id)
      if (error) return balas({ error: error.message }, 400)
      return balas({ ok: true })
    }

    return balas({ error: 'Aksi tidak dikenal.' }, 400)
  } catch (e) {
    return balas({ error: 'Terjadi kesalahan di server.' }, 500)
  }
})
