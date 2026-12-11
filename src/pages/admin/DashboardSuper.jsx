import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { ambilSemua } from '../../services/aspirasi'
import { ADMIN_MENU } from '../../data/peran'
import RingkasanAspirasi from '../../components/admin/RingkasanAspirasi'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Card from '../../components/ui/Card'

// Pintasan ke semua halaman kelola (diambil dari menu agar selalu sama).
const PINTASAN = ADMIN_MENU.flatMap((m) => m.anak ?? [m]).filter((m) => m.to !== '/admin/super' && m.to !== '/admin/akun-saya')

export default function DashboardSuper() {
  const [daftar, setDaftar] = useState([])

  useEffect(() => {
    if (supabase) ambilSemua().then(setDaftar).catch(() => {})
  }, [])

  if (!supabase) return <PesanKonfigurasi />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-maroon sm:text-3xl">Ringkasan</h1>
        <p className="text-sm text-stone-600">Gambaran aspirasi mahasiswa dan pintasan ke halaman kelola.</p>
      </div>
      <section>
        <h2 className="mb-3 text-lg">Aspirasi mahasiswa</h2>
        <RingkasanAspirasi daftar={daftar} />
      </section>
      <section>
        <h2 className="mb-3 text-lg">Pintasan</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PINTASAN.map((p) => (
            <Link key={p.to} to={p.to}>
              <Card hover className="flex items-center justify-between !py-4">
                <span className="font-medium">{p.label}</span>
                <span aria-hidden className="text-maroon">→</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
