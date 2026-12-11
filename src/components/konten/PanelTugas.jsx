import { useState } from 'react'
import { simpanTugas } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import DaftarTeks from './DaftarTeks'

export default function PanelTugas({ grup, awal, onSelesai }) {
  const [tugas, setTugas] = useState(awal ?? [])
  const [pesan, setPesan] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  const simpan = async () => {
    const bersih = tugas.map((t) => t.trim()).filter(Boolean)
    setPesan('')
    setBusy(true)
    try { await simpanTugas(grup, bersih); setTugas(bersih); setOk(true); await onSelesai() }
    catch { setPesan('Gagal menyimpan. Coba lagi.') }
    setBusy(false)
  }

  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-lg">Tugas dan tanggung jawab</h3>
        <p className="text-sm text-stone-600">Maksimal 10 tugas. Tugas kosong diabaikan saat disimpan.</p>
      </div>
      <DaftarTeks nilai={tugas} onUbah={(v) => { setOk(false); setTugas(v) }} tambah="+ Tambah tugas" placeholder="Tulis satu tugas" />
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      {ok && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-900">Tersimpan.</p>}
      <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan tugas'}</Button>
    </Card>
  )
}
