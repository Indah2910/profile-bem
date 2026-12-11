import { useState } from 'react'
import Badge from '../ui/Badge'

const FILTER = ['Semua', 'Selesai', 'Berjalan', 'Perencanaan']

export default function ProkerList({ proker }) {
  const [filter, setFilter] = useState('Semua')
  const tampil = filter === 'Semua' ? proker : proker.filter((p) => p.status === filter)

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {FILTER.map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              f === filter ? 'bg-maroon text-white' : 'bg-rose-50 text-stone-700 hover:bg-rose-100'}`}>
            {f}
          </button>
        ))}
      </div>
      {tampil.length === 0 && <p className="text-sm text-stone-500">Belum ada program kerja pada status ini.</p>}
      <ul className="divide-y divide-rose-100">
        {tampil.map((p, i) => (
          <li key={`${p.judul}-${i}`} className="py-2.5">
            <div className="flex items-center justify-between gap-3">
              <span>{p.judul}</span>
              <Badge status={p.status} />
            </div>
            {(p.waktu || p.keterangan) && (
              <p className="mt-0.5 text-xs text-stone-500">{[p.waktu, p.keterangan].filter(Boolean).join(' · ')}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
