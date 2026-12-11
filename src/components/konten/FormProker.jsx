import { useState } from 'react'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'

export const STATUS_PROKER = ['Perencanaan', 'Berjalan', 'Selesai']

export default function FormProker({ awal, onSimpan, onBatal }) {
  const [f, setF] = useState({ judul: awal?.judul ?? '', status: awal?.status ?? 'Perencanaan', waktu: awal?.waktu ?? '', keterangan: awal?.keterangan ?? '' })
  const [galat, setGalat] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const simpan = async () => {
    if (f.judul.trim().length < 3) return setGalat('Nama program kerja minimal 3 karakter.')
    setBusy(true)
    setGalat('')
    try { await onSimpan({ judul: f.judul.trim(), status: f.status, waktu: f.waktu.trim(), keterangan: f.keterangan.trim() }) }
    catch { setGalat('Gagal menyimpan. Coba lagi.'); setBusy(false) }
  }

  return (
    <div className="space-y-4">
      <Field label="Nama program kerja"><input className={inputCls} maxLength={120} value={f.judul} onChange={set('judul')} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Status">
          <select className={inputCls} value={f.status} onChange={set('status')}>{STATUS_PROKER.map((s) => <option key={s}>{s}</option>)}</select>
        </Field>
        <Field label="Waktu (opsional)" hint="Contoh: Maret 2026"><input className={inputCls} maxLength={40} value={f.waktu} onChange={set('waktu')} /></Field>
      </div>
      <Field label="Keterangan singkat (opsional)" hint="Tampil kecil di bawah nama program kerja."><textarea className={`${inputCls} min-h-20 resize-y`} maxLength={300} value={f.keterangan} onChange={set('keterangan')} /></Field>
      {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onBatal}>Batal</Button>
        <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Button>
      </div>
    </div>
  )
}
