import { useParams } from 'react-router-dom'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { KEMENTERIAN } from '../../data/struktur'
import { gabung } from '../../hooks/useStruktur'
import { ambilStruktur, hapusPengurus, tambahPengurus, ubahPengurus } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Konfirmasi from '../ui/Konfirmasi'
import Modal from '../ui/Modal'
// import Tabs from '../ui/Tabs'
import BarisOrang from './BarisOrang'
import FormPengurus from './FormPengurus'
import PanelProfil from './PanelProfil'
import PanelProker from './PanelProker'
import PanelTugas from './PanelTugas'

// anggota/proker: kelompok ini punya daftar anggota dan program kerja atau tidak.
const GRUP = [
  { id: 'presiden', label: 'Presiden', jabatan: 'Presiden Mahasiswa', anggota: false, proker: false, pimpinan: true },
  { id: 'wakil', label: 'Wakil Presiden', jabatan: 'Wakil Presiden Mahasiswa', anggota: false, proker: false, pimpinan: true },
  { id: 'sekretaris', label: 'Sekretaris', jabatan: 'Sekretaris', anggota: true, proker: true, pimpinan: true },
  { id: 'bendahara', label: 'Bendahara', jabatan: 'Bendahara', anggota: true, proker: true, pimpinan: true },
  ...KEMENTERIAN.map((k) => ({ id: k.slug, label: k.label, jabatan: `Menteri ${k.nama.replace('Kementerian ', '')}`, anggota: true, proker: true, pimpinan: false })),
]

// Urutan halaman: profil (kepala dan ringkasan), tugas, anggota, lalu program kerja.
export default function EditorPengurus() {
  const [data, setData] = useState(null)
  const [galat, setGalat] = useState('')
  const { grup: grupParam } = useParams()
  const grup = GRUP.some((item) => item.id === grupParam)
    ? grupParam
    : GRUP[0].id
  const [form, setForm] = useState(null) // { peran, item? }
  const [hapus, setHapus] = useState(null)
  const [busy, setBusy] = useState(false)

  const muat = useCallback(async () => {
    try { setData(await ambilStruktur()); setGalat('') }
    catch { setGalat('Data gagal dimuat. Pastikan migrasi-tahap-9.sql dan migrasi-tahap-10.sql sudah dijalankan.') }
  }, [])
  useEffect(() => { muat() }, [muat])

  // Nilai yang sedang tampil di web (data contoh atau data asli), dipakai sebagai isian awal.
  const efektif = useMemo(() => (data ? gabung(data) : null), [data])

  if (galat && !data) return <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{galat}</p>
  if (!data) return <p className="text-stone-500">Memuat...</p>

  const g = GRUP.find((x) => x.id === grup)
  const tampil = g.pimpinan ? efektif.pimpinan[grup] : efektif.kementerian.find((k) => k.slug === grup)
  const baris = data.pengurus.filter((r) => r.grup === grup)
  const kepala = baris.find((r) => r.peran === 'kepala')
  const anggota = baris.filter((r) => r.peran === 'anggota').sort((a, b) => a.urutan - b.urutan)
  const proker = data.proker.filter((r) => r.grup === grup).sort((a, b) => a.urutan - b.urutan)

  const simpan = async (d) => {
    if (form.item) await ubahPengurus(form.item, d)
    else await tambahPengurus({ grup, peran: form.peran, urutan: anggota.length, ...d })
    setForm(null)
    await muat()
  }

  const konfirmHapus = async () => {
    setBusy(true)
    try { await hapusPengurus(hapus); setHapus(null); await muat() }
    catch { setGalat('Gagal menghapus.'); setHapus(null) }
    setBusy(false)
  }

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-rose-200/70 bg-gradient-to-r from-rose-50 to-white p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#64151d] text-white">
            <span className="text-lg font-semibold">i</span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-[#64151d]">
                Informasi Pengelolaan Struktur
              </h3>
              <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-[#64151d]">
                Penting
              </span>
            </div>

            <p className="text-sm leading-relaxed text-stone-600">
              Kelompok yang belum memiliki data akan menggunakan data contoh.
              Setelah kamu menyimpan perubahan, data contoh anggota dan program
              kerja pada kelompok tersebut akan digantikan dengan data yang kamu
              masukkan. Pastikan seluruh data sudah sesuai sebelum menyimpan.
            </p>
          </div>
        </div>
      </div>

      {galat && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{galat}</p>}

      <PanelProfil key={`profil-${grup}`} grup={grup} jabatan={g.jabatan} labelRingkas={g.pimpinan ? 'Ringkasan jabatan' : 'Deskripsi kementerian'}
        kepala={kepala} ringkasAwal={tampil.ringkas ?? tampil.deskripsi}
        onKepala={(item) => setForm({ peran: 'kepala', item })} onSelesai={muat} />

      <PanelTugas key={`tugas-${grup}`} grup={grup} awal={tampil.jobdesk} onSelesai={muat} />

      {g.anggota && (
        <Card className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg">Anggota</h3>
            <Button variant="outline" onClick={() => setForm({ peran: 'anggota' })}>+ Tambah anggota</Button>
          </div>
          {anggota.length === 0 && <p className="text-sm text-stone-500">Belum ada anggota di database.</p>}
          <div className="divide-y divide-rose-100">
            {anggota.map((a) => (
              <BarisOrang key={a.id} nama={a.nama} jabatan={a.jabatan} foto={a.foto_url}
                onUbah={() => setForm({ peran: 'anggota', item: a })} onHapus={() => setHapus(a)} />
            ))}
          </div>
        </Card>
      )}

      {g.proker && <PanelProker grup={grup} daftar={proker} onUbah={muat} />}

      {form && (
        <Modal judul={form.item ? 'Ubah data' : form.peran === 'kepala' ? `Isi data ${g.jabatan}` : 'Tambah anggota'} onTutup={() => setForm(null)}>
          <FormPengurus awal={form.item} perluJabatan={form.peran === 'anggota'} onSimpan={simpan} onBatal={() => setForm(null)} />
        </Modal>
      )}
      {hapus && <Konfirmasi judul="Hapus anggota?" busy={busy} onBatal={() => setHapus(null)} onOk={konfirmHapus} teks={`${hapus.nama} akan dihapus dari daftar anggota beserta fotonya.`} />}
    </div>
  )
}
