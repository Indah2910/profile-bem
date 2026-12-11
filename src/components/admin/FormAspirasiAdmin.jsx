import { useState } from 'react'
import { BATAS, KATEGORI_ASPIRASI } from '../../data/aspirasi'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'
import Saklar from '../ui/Saklar'

// awal = aspirasi yang diedit; kosong = menambah aspirasi baru (misalnya aspirasi yang diterima langsung dari mahasiswa).
export default function FormAspirasiAdmin({ awal, onSimpan, onBatal }) {
  const [f, setF] = useState({
    kategori: awal?.kategori ?? KATEGORI_ASPIRASI[0], judul: awal?.judul ?? '', isi: awal?.isi ?? '',
    anon: awal?.anon ?? true, nama: awal?.nama ?? '', nim: awal?.nim ?? '', email: awal?.email ?? '',
  })
  const [galat, setGalat] = useState({})
  const [pesan, setPesan] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const kategori = [...new Set([f.kategori, ...KATEGORI_ASPIRASI])]

  const simpan = async () => {
    const g = {}
    if (f.judul.trim().length < 3) g.judul = 'Judul minimal 3 karakter.'
    if (f.isi.trim().length < BATAS.isiMin) g.isi = `Isi minimal ${BATAS.isiMin} karakter.`
    if (!f.anon && f.nama.trim().length < 2) g.nama = 'Nama wajib diisi jika tidak anonim.'
    setGalat(g)
    if (Object.keys(g).length) return
    setBusy(true)
    setPesan('')
    try { await onSimpan(f) }
    catch { setPesan('Gagal menyimpan. Periksa isian lalu coba lagi.'); setBusy(false) }
  }

  return (
    <div className="space-y-4">
      <Saklar aktif={f.anon} onUbah={(v) => setF({ ...f, anon: v })} label="Anonim"
        deskripsi={f.anon ? 'Nama, NIM, dan email dikosongkan.' : 'Isi identitas pengirim di bawah.'} />
      {!f.anon && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama" error={galat.nama}><input className={inputCls} value={f.nama} onChange={set('nama')} /></Field>
          <Field label="NIM (opsional)"><input className={inputCls} value={f.nim} onChange={set('nim')} /></Field>
          <div className="sm:col-span-2"><Field label="Email (opsional)"><input type="email" className={inputCls} value={f.email} onChange={set('email')} /></Field></div>
        </div>
      )}
      <Field label="Kategori">
        <select className={inputCls} value={f.kategori} onChange={set('kategori')}>{kategori.map((k) => <option key={k}>{k}</option>)}</select>
      </Field>
      <Field label="Judul" error={galat.judul}><input className={inputCls} maxLength={BATAS.judul} value={f.judul} onChange={set('judul')} /></Field>
      <Field label="Isi aspirasi" error={galat.isi} hint={`${f.isi.length} / ${BATAS.isi} karakter`}>
        <textarea className={`${inputCls} min-h-32 resize-y`} maxLength={BATAS.isi} value={f.isi} onChange={set('isi')} />
      </Field>
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onBatal}>Batal</Button>
        <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : awal ? 'Simpan perubahan' : 'Tambah aspirasi'}</Button>
      </div>
    </div>
  )
}
