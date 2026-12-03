import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { ambilTerjawab } from '../../services/aspirasi'
import { tgl } from '../../utils/tanggal'
import Card from '../ui/Card'
import Pill from '../ui/Pill'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

// Menampilkan aspirasi yang sudah ditanggapi. Bagian ini tersembunyi selama belum ada datanya.
export default function AspirasiTerjawab() {
  const [data, setData] = useState([])

  useEffect(() => {
    if (!supabase) return
    let batal = false
    ambilTerjawab().then((d) => !batal && setData(d)).catch(() => {})
    return () => { batal = true }
  }, [])

  if (data.length === 0) return null

  return (
    <section className="mt-16">
      <Reveal><SectionTitle>Aspirasi yang Sudah Ditanggapi</SectionTitle></Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        {data.map((a, i) => (
          <Reveal key={a.id} delay={(i % 2) * 100} className="h-full">
            <Card hover className="flex h-full flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <Pill nada="brand">{a.kategori}</Pill>
                <span className="text-xs text-stone-500">{tgl(a.ditanggapi_pada)}</span>
              </div>
              <h3 className="text-lg">{a.judul}</h3>
              <p className="line-clamp-3 text-sm text-stone-600">{a.isi}</p>
              <div className="mt-auto rounded-xl bg-sand/50 p-4">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-maroon">Tanggapan BEM</p>
                <p className="text-sm text-stone-800">{a.tanggapan}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
