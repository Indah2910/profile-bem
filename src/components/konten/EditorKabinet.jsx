import { useEffect, useState } from 'react'
import { KABINET } from '../../data/logo'
import { ambilKabinet, simpanKabinet } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'
import Saklar from '../ui/Saklar'

export default function EditorKabinet() {
  const [f, setF] = useState(null)
  const [pesan, setPesan] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  // Mulai dari data tersimpan, atau dari teks contoh di kode bila belum pernah disimpan.
  useEffect(() => {
    ambilKabinet().then((d) => setF({ ...KABINET, ...(d ?? {}) })).catch(() => { setF(KABINET); setPesan('Data tersimpan gagal dimuat. Pastikan migrasi-tahap-9.sql sudah dijalankan.') })
  }, [])

  if (!f) return <p className="text-stone-500">Memuat...</p>

  const set = (k) => (e) => { setOk(false); setF({ ...f, [k]: e.target.value }) }
  const ubahUnsur = (i, k, v) => { setOk(false); setF({ ...f, unsur: f.unsur.map((u, n) => (n === i ? { ...u, [k]: v } : u)) }) }
  const tambahUnsur = () => setF({ ...f, unsur: [...f.unsur, { judul: '', teks: '' }] })
  const hapusUnsur = (i) => setF({ ...f, unsur: f.unsur.filter((_, n) => n !== i) })

  const simpan = async () => {
    const unsur = f.unsur.filter((u) => u.judul.trim() && u.teks.trim()).map((u) => ({ judul: u.judul.trim(), teks: u.teks.trim() }))
    if (!f.tagline.trim() || !f.deskripsi.trim() || unsur.length === 0) return setPesan('Tagline, penjelasan, dan minimal satu unsur wajib diisi.')
    setBusy(true)
    setPesan('')
    try { await simpanKabinet({ draf: f.draf, tagline: f.tagline.trim(), deskripsi: f.deskripsi.trim(), unsur }); setF({ ...f, unsur }); setOk(true) }
    catch { setPesan('Gagal menyimpan. Coba lagi.') }
    setBusy(false)
  }

  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-lg">Makna logo kabinet</h3>
        <p className="text-sm text-stone-600">Teks di kartu Logo Kabinet pada Beranda. Matikan tanda draf setelah teksnya sesuai filosofi resmi.</p>
      </div>
      <Field label="Tagline"><input className={inputCls} maxLength={120} value={f.tagline} onChange={set('tagline')} /></Field>
      <Field label="Penjelasan"><textarea className={`${inputCls} min-h-28 resize-y`} value={f.deskripsi} onChange={set('deskripsi')} /></Field>

      <div className="space-y-3">
        <p className="text-sm font-medium">Unsur logo</p>
        {f.unsur.map((u, i) => (
          <div key={i} className="grid gap-2 rounded-xl bg-cream p-3 sm:grid-cols-[10rem_1fr_auto]">
            <input className={inputCls} placeholder="Nama unsur" maxLength={40} value={u.judul} onChange={(e) => ubahUnsur(i, 'judul', e.target.value)} />
            <input className={inputCls} placeholder="Maknanya" value={u.teks} onChange={(e) => ubahUnsur(i, 'teks', e.target.value)} />
            <button onClick={() => hapusUnsur(i)} className="rounded-lg border border-red-300 px-3 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50">Hapus</button>
          </div>
        ))}
        {f.unsur.length < 6 && <Button variant="outline" onClick={tambahUnsur}>+ Tambah unsur</Button>}
      </div>

      <Saklar aktif={f.draf} onUbah={(v) => { setOk(false); setF({ ...f, draf: v }) }} label="Tandai sebagai teks draf" deskripsi="Selama aktif, label “Teks draf” tampil di web. Matikan jika teks sudah resmi." />

      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      {ok && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-900">Tersimpan. Beranda sudah memakai teks ini.</p>}
      <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Button>
    </Card>
  )
}
