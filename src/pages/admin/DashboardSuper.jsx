import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { ambilSemua } from '../../services/aspirasi'
import PanelAkun from '../../components/admin/PanelAkun'
import RingkasanAspirasi from '../../components/admin/RingkasanAspirasi'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'

export default function DashboardSuper() {
  const [daftar, setDaftar] = useState([])

  useEffect(() => {
    if (supabase) ambilSemua().then(setDaftar).catch(() => {})
  }, [])

  if (!supabase) return <PesanKonfigurasi />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-maroon sm:text-3xl">Ringkasan dan Akun</h1>
        <p className="text-sm text-stone-600">Gambaran seluruh sistem dan pengelolaan akun admin.</p>
      </div>
      <section>
        <h2 className="mb-3 text-lg">Aspirasi mahasiswa</h2>
        <RingkasanAspirasi daftar={daftar} />
      </section>
      <PanelAkun />
    </div>
  )
}
