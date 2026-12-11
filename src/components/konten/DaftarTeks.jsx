import { inputCls } from '../ui/Field'

const kecil = 'grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-xs transition-colors disabled:opacity-30'

// Daftar teks yang bisa ditambah, diubah, dihapus, dan diurutkan. Dipakai untuk misi dan tugas.
export default function DaftarTeks({ nilai, onUbah, maks = 10, tambah = '+ Tambah', placeholder = '' }) {
  const ubah = (i, v) => onUbah(nilai.map((t, n) => (n === i ? v : t)))
  const hapus = (i) => onUbah(nilai.filter((_, n) => n !== i))
  const geser = (i, arah) => {
    const b = [...nilai]
    const j = i + arah
    if (j < 0 || j >= b.length) return
    ;[b[i], b[j]] = [b[j], b[i]]
    onUbah(b)
  }

  return (
    <div className="space-y-2">
      {nilai.map((t, i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="grid h-10 w-6 shrink-0 place-items-center text-sm text-stone-400">{i + 1}</span>
          <textarea rows={2} maxLength={200} className={`${inputCls} resize-y`} value={t} placeholder={placeholder} onChange={(e) => ubah(i, e.target.value)} />
          <div className="flex shrink-0 gap-1">
            <button type="button" className={`${kecil} border-rose-200 hover:bg-cream`} onClick={() => geser(i, -1)} disabled={i === 0} aria-label="Naikkan">▲</button>
            <button type="button" className={`${kecil} border-rose-200 hover:bg-cream`} onClick={() => geser(i, 1)} disabled={i === nilai.length - 1} aria-label="Turunkan">▼</button>
            <button type="button" className={`${kecil} border-red-300 text-red-700 hover:bg-red-50`} onClick={() => hapus(i)} aria-label="Hapus">✕</button>
          </div>
        </div>
      ))}
      {nilai.length < maks && (
        <button type="button" onClick={() => onUbah([...nilai, ''])}
          className="rounded-lg border border-maroon px-3 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white">{tambah}</button>
      )}
    </div>
  )
}
