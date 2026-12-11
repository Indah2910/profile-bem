import { supabase } from '../../lib/supabase'
import PesanKonfigurasi from '../common/PesanKonfigurasi'

// Kerangka halaman dashboard: judul, keterangan singkat, lalu isinya.
export default function HalamanAdmin({ judul, deskripsi, children }) {
  if (!supabase) return <PesanKonfigurasi />
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-maroon sm:text-3xl">{judul}</h1>
        {deskripsi && <p className="text-sm text-stone-600">{deskripsi}</p>}
      </div>
      {children}
    </div>
  )
}
