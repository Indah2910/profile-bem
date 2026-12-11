import { useEffect, useState } from 'react'
import { ambilLogo, hapusLogo, simpanLogo } from '../../services/konten'
import Logo from '../common/Logo'
import Button from '../ui/Button'
import Card from '../ui/Card'
import UnggahFoto from './UnggahFoto'
import EditorKabinet from './EditorKabinet'

const JENIS = [
  { id: 'bem', judul: 'Logo BEM', info: 'Tampil di navbar dan dashboard.' },
  { id: 'kabinet', judul: 'Logo Kabinet', info: 'Tampil di navbar dan kartu Logo Kabinet.' },
]

function KartuLogo({ jenis, judul, info, lama, onUbah }) {
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [pesan, setPesan] = useState('')
  const kustom = lama?.[jenis]

  const jalankan = async (fn) => {
    setBusy(true)
    setPesan('')
    try { onUbah(await fn()); setFile(null) }
    catch { setPesan('Gagal menyimpan logo. Coba lagi.') }
    setBusy(false)
  }

  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-lg">{judul}</h3>
        <p className="text-sm text-stone-600">{info}</p>
      </div>
      <div className="flex items-center gap-4 rounded-xl bg-maroon-dark p-4">
        <Logo variant={jenis} size={72} />
        <p className="text-xs text-rose-100">Tampilan saat ini di web ({kustom ? 'logo yang kamu unggah' : 'logo bawaan dari kode'}).</p>
      </div>
      <UnggahFoto label="Pilih logo baru (PNG transparan paling bagus)" url={kustom?.url} file={file} onPilih={setFile} />
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => jalankan(() => simpanLogo(jenis, file, lama))} disabled={busy || !file}>{busy ? 'Menyimpan...' : 'Simpan logo'}</Button>
        {kustom && <Button variant="outline" onClick={() => jalankan(() => hapusLogo(jenis, lama))} disabled={busy}>Kembalikan ke logo bawaan</Button>}
      </div>
    </Card>
  )
}

export default function EditorLogo() {
  const [lama, setLama] = useState(undefined) // undefined = sedang memuat

  useEffect(() => { ambilLogo().then(setLama).catch(() => setLama(null)) }, [])
  if (lama === undefined) return <p className="text-stone-500">Memuat...</p>

  return (
    <div className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        {JENIS.map((j) => <KartuLogo key={j.id} jenis={j.id} judul={j.judul} info={j.info} lama={lama} onUbah={setLama} />)}
      </div>
      <EditorKabinet />
    </div>
  )
}
