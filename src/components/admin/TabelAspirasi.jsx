import { NADA_STATUS } from '../../data/aspirasi'
import { tgl } from '../../utils/tanggal'
import Pill from '../ui/Pill'

export default function TabelAspirasi({ daftar, onBuka }) {
  if (daftar.length === 0) return <p className="py-12 text-center text-stone-500">Tidak ada aspirasi yang cocok.</p>
  return (
    <div className="overflow-x-auto rounded-2xl border border-rose-100 bg-white">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
            {['Tanggal', 'Kategori', 'Aspirasi', 'Pengirim', 'Status', ''].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {daftar.map((a) => (
            <tr key={a.id} onClick={() => onBuka(a)} className="cursor-pointer border-t border-rose-100 transition-colors hover:bg-cream">
              <td className="whitespace-nowrap px-4 py-3">{tgl(a.created_at)}</td>
              <td className="whitespace-nowrap px-4 py-3">{a.kategori}</td>
              <td className="max-w-xs px-4 py-3">
                <p className="truncate font-medium">{a.judul}</p>
                <p className="truncate text-xs text-stone-500">{a.isi}</p>
              </td>
              <td className="whitespace-nowrap px-4 py-3">{a.anon ? 'Anonim' : a.nama}</td>
              <td className="px-4 py-3"><Pill nada={NADA_STATUS[a.status]}>{a.status}</Pill></td>
              <td className="px-4 py-3 text-maroon">Buka →</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
