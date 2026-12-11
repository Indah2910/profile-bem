import { useState } from 'react'
import { simpanInfoKelompok } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'

// Ringkasan (atau deskripsi) dan daftar tugas satu kelompok. Satu tugas per baris.
export default function PanelInfoKelompok({ grup, labelRingkas, ringkasAwal, jobdeskAwal, onSelesai }) {
  const [ringkas, setRingkas] = useState(ringkasAwal ?? '')
  const [tugas, setTugas] = useState((jobdeskAwal ?? []).join('\n'))
  const [pesan, setPesan] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  const simpan = async () => {
    const jobdesk = tugas.split('\n').map((t) => t.trim()).filter(Boolean)
    if (ringkas.trim().length < 10) return setPesan(`${labelRingkas} minimal 10 karakter.`)
    if (jobdesk.length > 10) return setPesan('Maksimal 10 tugas.')
    if (jobdesk.some((t) => t.length > 200)) return setPesan('Satu tugas maksimal 200 karakter.')
    setPesan('')
    setBusy(true)
    try { await simpanInfoKelompok(grup, { ringkas: ringkas.trim(), jobdesk }); setOk(true); await onSelesai() }
    catch { setPesan('Gagal menyimpan. Coba lagi.') }
    setBusy(false)
  }

  return (
    <Card className="space-y-4">
      <h3 className="text-lg">Profil dan tugas</h3>
      <Field label={labelRingkas}><textarea className={`${inputCls} min-h-20 resize-y`} maxLength={400} value={ringkas} onChange={(e) => { setOk(false); setRingkas(e.target.value) }} /></Field>
      <Field label="Tugas dan tanggung jawab" hint="Tulis satu tugas per baris, maksimal 10.">
        <textarea className={`${inputCls} min-h-32 resize-y`} value={tugas} onChange={(e) => { setOk(false); setTugas(e.target.value) }} />
      </Field>
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      {ok && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-900">Tersimpan.</p>}
      <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan profil dan tugas'}</Button>
    </Card>
  )
}
