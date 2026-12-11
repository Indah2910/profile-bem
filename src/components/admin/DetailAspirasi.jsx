import { useEffect, useState } from 'react'
import { STATUS_ASPIRASI } from '../../data/aspirasi'
import { tglWaktu } from '../../utils/tanggal'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'
import Saklar from '../ui/Saklar'

// Panel geser dari kanan: baca, ubah status, tanggapi, edit isi, atau hapus aspirasi.
export default function DetailAspirasi({ item, onTutup, onSimpan, onEdit, onHapus }) {
  const [status, setStatus] = useState(item.status)
  const [tanggapan, setTanggapan] = useState(item.tanggapan ?? '')
  const [publik, setPublik] = useState(item.publik)
  const [busy, setBusy] = useState(false)
  const [galat, setGalat] = useState('')

  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onTutup()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [onTutup])

  const simpan = async () => {
    if (publik && !tanggapan.trim()) return setGalat('Tulis tanggapan dulu sebelum menampilkannya di halaman publik.')
    setGalat('')
    setBusy(true)
    try { await onSimpan(item, { status, tanggapan, publik }) }
    catch { setGalat('Gagal menyimpan. Coba lagi.'); setBusy(false) }
  }

  return (
    <div onClick={onTutup} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <aside onClick={(e) => e.stopPropagation()} role="dialog" aria-label={item.judul}
        className="animate-page absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-maroon px-5 py-3 text-white">
          <p className="font-semibold">Detail aspirasi</p>
          <button onClick={onTutup} className="rounded-lg px-3 py-1 text-sm transition-colors hover:bg-white/15">Tutup ✕</button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <div>
            <p className="text-xs text-stone-500">{item.kategori} · {tglWaktu(item.created_at)}</p>
            <h3 className="mt-1 text-xl">{item.judul}</h3>
            <p className="mt-3 whitespace-pre-wrap rounded-xl bg-cream p-4 text-stone-800">{item.isi}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => onEdit(item)} className="rounded-lg border border-maroon px-3 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white">Edit isi</button>
              <button onClick={() => onHapus(item)} className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50">Hapus</button>
            </div>
          </div>

          <div className="rounded-xl border border-rose-100 p-4 text-sm">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-maroon">Pengirim</p>
            {item.anon ? <p>Anonim</p> : (
              <>
                <p className="font-medium">{item.nama}</p>
                {item.nim && <p className="text-stone-600">NIM {item.nim}</p>}
                {item.email && <p className="text-stone-600">{item.email}</p>}
              </>
            )}
          </div>

          <Field label="Status">
            <select className={inputCls} value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUS_ASPIRASI.map((s) => <option key={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Tanggapan BEM" hint="Kosongkan jika belum ada tanggapan.">
            <textarea className={`${inputCls} min-h-28 resize-y`} value={tanggapan} onChange={(e) => setTanggapan(e.target.value)} />
          </Field>
          <Saklar aktif={publik} onUbah={setPublik} label="Tampilkan di halaman publik"
            deskripsi="Judul, isi, dan tanggapan tampil tanpa nama. Pastikan tidak memuat data pribadi." />
          {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
        </div>

        <div className="border-t border-rose-100 p-4">
          <Button onClick={simpan} disabled={busy} className="w-full">{busy ? 'Menyimpan...' : 'Simpan status dan tanggapan'}</Button>
        </div>
      </aside>
    </div>
  )
}
