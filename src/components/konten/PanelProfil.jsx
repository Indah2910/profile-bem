import { useState } from 'react'
import { simpanRingkas } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'
import BarisOrang from './BarisOrang'

// Bagian paling atas satu kelompok: siapa kepalanya (nama dan foto) dan ringkasan profilnya.
export default function PanelProfil({ grup, jabatan, labelRingkas, kepala, ringkasAwal, onKepala, onSelesai }) {
  const [ringkas, setRingkas] = useState(ringkasAwal ?? '')
  const [pesan, setPesan] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  const simpan = async () => {
    if (ringkas.trim().length < 10) return setPesan(`${labelRingkas} minimal 10 karakter.`)
    setPesan('')
    setBusy(true)
    try { await simpanRingkas(grup, ringkas.trim()); setOk(true); await onSelesai() }
    catch { setPesan('Gagal menyimpan. Coba lagi.') }
    setBusy(false)
  }

  return (
    <Card className="space-y-5">
      <h3 className="text-lg">Profil {jabatan}</h3>
      {kepala ? (
        <BarisOrang nama={kepala.nama} jabatan={jabatan} foto={kepala.foto_url} onUbah={() => onKepala(kepala)} />
      ) : (
        <div className="rounded-xl border-2 border-dashed border-rose-200 p-5 text-center">
          <p className="mb-3 text-sm text-stone-600">Belum diisi (web menampilkan nama contoh).</p>
          <Button onClick={() => onKepala(null)}>Isi data {jabatan}</Button>
        </div>
      )}
      <Field label={labelRingkas}>
        <textarea className={`${inputCls} min-h-20 resize-y`} maxLength={400} value={ringkas} onChange={(e) => { setOk(false); setRingkas(e.target.value) }} />
      </Field>
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      {ok && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-900">Tersimpan.</p>}
      <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan ringkasan'}</Button>
    </Card>
  )
}
