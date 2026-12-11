import { useEffect, useState } from 'react'
import { PROFIL_BAWAAN } from '../../hooks/useProfil'
import { ambilProfil, simpanProfil } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'
import DaftarTeks from './DaftarTeks'

// Teks "Apa itu BEM", visi, dan misi (misi berupa daftar yang bisa ditambah, diubah, dihapus, dan diurutkan).
export default function EditorProfil() {
  const [f, setF] = useState(null)
  const [pesan, setPesan] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    ambilProfil()
      .then((d) => setF({ tentang: d?.tentang || PROFIL_BAWAAN.tentang, visi: d?.visi || PROFIL_BAWAAN.visi, misi: d?.misi?.length ? d.misi : PROFIL_BAWAAN.misi }))
      .catch(() => { setF(PROFIL_BAWAAN); setPesan('Data tersimpan gagal dimuat. Pastikan migrasi-tahap-9.sql sudah dijalankan.') })
  }, [])

  if (!f) return <p className="text-stone-500">Memuat...</p>
  const ubah = (k, v) => { setOk(false); setF({ ...f, [k]: v }) }

  const simpan = async () => {
    const misi = f.misi.map((m) => m.trim()).filter(Boolean)
    if (f.tentang.trim().length < 20) return setPesan('Penjelasan "Apa itu BEM" minimal 20 karakter.')
    if (f.visi.trim().length < 10) return setPesan('Visi minimal 10 karakter.')
    if (misi.length === 0) return setPesan('Isi minimal satu misi.')
    setPesan('')
    setBusy(true)
    try { await simpanProfil({ tentang: f.tentang.trim(), visi: f.visi.trim(), misi }); setF({ ...f, misi }); setOk(true) }
    catch { setPesan('Gagal menyimpan. Coba lagi.') }
    setBusy(false)
  }

  return (
    <div className="space-y-5">
      <Card className="space-y-4">
        <h3 className="text-lg">Apa itu BEM?</h3>
        <Field label="Penjelasan"><textarea className={`${inputCls} min-h-28 resize-y`} value={f.tentang} onChange={(e) => ubah('tentang', e.target.value)} /></Field>
      </Card>

      <Card className="space-y-4">
        <h3 className="text-lg">Visi</h3>
        <Field label="Pernyataan visi"><textarea className={`${inputCls} min-h-24 resize-y`} value={f.visi} onChange={(e) => ubah('visi', e.target.value)} /></Field>
      </Card>

      <Card className="space-y-4">
        <div>
          <h3 className="text-lg">Misi</h3>
          <p className="text-sm text-stone-600">Maksimal 10 misi. Urutannya sama dengan yang tampil di web.</p>
        </div>
        <DaftarTeks nilai={f.misi} onUbah={(v) => ubah('misi', v)} tambah="+ Tambah misi" placeholder="Tulis satu misi" />
      </Card>

      {pesan && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{pesan}</p>}
      {ok && <p className="rounded-xl bg-green-50 p-4 text-sm text-green-900">Tersimpan. Beranda sudah memakai teks ini.</p>}
      <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan semua'}</Button>
    </div>
  )
}
