import { useState } from 'react'
import { hapusProker, tambahProker, ubahProker, urutkanProker } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Konfirmasi from '../ui/Konfirmasi'
import Modal from '../ui/Modal'
import Pill from '../ui/Pill'
import FormProker from './FormProker'

const NADA = { Selesai: 'ok', Berjalan: 'wip', Perencanaan: 'brand' }
const kecil = 'rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors disabled:opacity-30'

// Tambah, ubah, hapus, dan urutkan program kerja satu kelompok.
export default function PanelProker({ grup, daftar, onUbah }) {
  const [form, setForm] = useState(null) // {} = tambah, { item } = ubah
  const [hapus, setHapus] = useState(null)
  const [busy, setBusy] = useState(false)
  const [galat, setGalat] = useState('')

  const simpan = async (d) => {
    if (form.item) await ubahProker(form.item.id, d)
    else await tambahProker({ grup, urutan: daftar.length, ...d })
    setForm(null)
    await onUbah()
  }

  const geser = async (i, arah) => {
    const b = [...daftar]
    const j = i + arah
    if (j < 0 || j >= b.length) return
    ;[b[i], b[j]] = [b[j], b[i]]
    try { await urutkanProker(b); await onUbah() } catch { setGalat('Urutan gagal disimpan.') }
  }

  const konfirmHapus = async () => {
    setBusy(true)
    try { await hapusProker(hapus.id); setHapus(null); await onUbah() }
    catch { setGalat('Program kerja gagal dihapus.'); setHapus(null) }
    setBusy(false)
  }

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg">Program kerja</h3>
        <Button variant="outline" onClick={() => setForm({})}>+ Tambah program kerja</Button>
      </div>
      {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
      {daftar.length === 0 && <p className="text-sm text-stone-500">Belum ada program kerja di database.</p>}

      <ul className="divide-y divide-rose-100">
        {daftar.map((p, i) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-medium">{p.judul}</p>
                <Pill nada={NADA[p.status]}>{p.status}</Pill>
              </div>
              {(p.waktu || p.keterangan) && <p className="mt-0.5 text-xs text-stone-500">{[p.waktu, p.keterangan].filter(Boolean).join(' · ')}</p>}
            </div>
            <div className="flex gap-2">
              <button className={`${kecil} border-rose-200 hover:bg-cream`} onClick={() => geser(i, -1)} disabled={i === 0} aria-label="Naikkan">▲</button>
              <button className={`${kecil} border-rose-200 hover:bg-cream`} onClick={() => geser(i, 1)} disabled={i === daftar.length - 1} aria-label="Turunkan">▼</button>
              <button className={`${kecil} border-maroon text-maroon hover:bg-maroon hover:text-white`} onClick={() => setForm({ item: p })}>Ubah</button>
              <button className={`${kecil} border-red-300 text-red-700 hover:bg-red-50`} onClick={() => setHapus(p)}>Hapus</button>
            </div>
          </li>
        ))}
      </ul>

      {form && <Modal judul={form.item ? 'Ubah program kerja' : 'Tambah program kerja'} onTutup={() => setForm(null)}><FormProker awal={form.item} onSimpan={simpan} onBatal={() => setForm(null)} /></Modal>}
      {hapus && <Konfirmasi judul="Hapus program kerja?" busy={busy} onBatal={() => setHapus(null)} onOk={konfirmHapus} teks={`Program kerja "${hapus.judul}" akan dihapus dari halaman Struktur.`} />}
    </Card>
  )
}
