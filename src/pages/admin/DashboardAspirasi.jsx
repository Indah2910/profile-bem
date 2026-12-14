
import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import { KATEGORI_ASPIRASI, STATUS_ASPIRASI } from '../../data/aspirasi'
import {
  ambilSemua, hapusAspirasi, kirimAspirasi,
  perbaruiAspirasi, ubahIsiAspirasi
} from '../../services/aspirasi'

import DetailAspirasi from '../../components/admin/DetailAspirasi'
import FormAspirasiAdmin from '../../components/admin/FormAspirasiAdmin'
import TabelAspirasi from '../../components/admin/TabelAspirasi'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Button from '../../components/ui/Button'
import { inputCls } from '../../components/ui/Field'
import Konfirmasi from '../../components/ui/Konfirmasi'
import Modal from '../../components/ui/Modal'

const statistik = [
  { id: 'semua', label: 'Total Aspirasi', icon: 'inbox' },
  ...STATUS_ASPIRASI.map((s, i) => ({
    id: s,
    label: s,
    icon: ['bell', 'eye', 'clock', 'check-circle'][i],
  })),
]

function Ikon({ nama }) {
  const path = {
    inbox: <><path d="M4 4h16v16H4z"/><path d="M4 13h4l2 3h4l2-3h4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    'check-circle': <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  }

  return (
    <svg width="20" height="20" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {path[nama]}
    </svg>
  )
}

export default function DashboardAspirasi() {
  const { session } = useAuth()
  const [daftar, setDaftar] = useState([])
  const [memuat, setMemuat] = useState(true)
  const [galat, setGalat] = useState('')
  const [tab, setTab] = useState('semua')
  const [kategori, setKategori] = useState('semua')
  const [cari, setCari] = useState('')
  const [pilih, setPilih] = useState(null)
  const [form, setForm] = useState(null)
  const [hapus, setHapus] = useState(null)
  const [busyHapus, setBusyHapus] = useState(false)

  const muat = useCallback(async () => {
    setMemuat(true)
    setGalat('')
    try {
      setDaftar(await ambilSemua())
    } catch {
      setGalat('Data gagal dimuat. Periksa konfigurasi Supabase dan hak akses akun.')
    } finally {
      setMemuat(false)
    }
  }, [])

  useEffect(() => {
    if (supabase) muat()
  }, [muat])

  const simpan = async (item, patch) => {
    const baru = await perbaruiAspirasi(item.id, {
      ...patch, userId: session.user.id
    })
    setDaftar(d => d.map(x => x.id === item.id ? baru : x))
    setPilih(null)
  }

  const simpanForm = async (f) => {
    if (form.item) {
      const baru = await ubahIsiAspirasi(form.item.id, f)
      setDaftar(d => d.map(x => x.id === baru.id ? baru : x))
      setPilih(p => p && p.id === baru.id ? baru : p)
    } else {
      await kirimAspirasi(f)
      await muat()
    }
    setForm(null)
  }

  const konfirmHapus = async () => {
    setBusyHapus(true)
    try {
      await hapusAspirasi(hapus.id)
      setDaftar(d => d.filter(x => x.id !== hapus.id))
      setPilih(null)
      setHapus(null)
    } catch {
      setGalat('Aspirasi gagal dihapus. Silakan coba lagi.')
      setHapus(null)
    } finally {
      setBusyHapus(false)
    }
  }

  const tampil = useMemo(() => {
    const kata = cari.trim().toLowerCase()
    return daftar.filter(a =>
      (tab === 'semua' || a.status === tab) &&
      (kategori === 'semua' || a.kategori === kategori) &&
      `${a.judul} ${a.isi} ${a.nama ?? ''}`.toLowerCase().includes(kata)
    )
  }, [daftar, tab, kategori, cari])

  const hitung = id => id === 'semua'
    ? daftar.length
    : daftar.filter(a => a.status === id).length

  if (!supabase) return <PesanKonfigurasi />

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-maroon sm:text-3xl">
            Aspirasi Mahasiswa
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Kelola dan pantau aspirasi mahasiswa.
          </p>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" onClick={muat} disabled={memuat}>
            {memuat ? 'Memuat...' : 'Muat ulang'}
          </Button>
          <Button onClick={() => setForm({})}>
            + Tambah aspirasi
          </Button>
        </div>
      </div>

      {/* Statistik
      <section className="space-y-3">
        <h2 className="font-semibold text-stone-800">Ringkasan Aspirasi</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {statistik.map(s => (
            <button
              key={s.id}
              onClick={() => setTab(s.id)}
              className={`rounded-xl border p-4 text-left transition hover:border-maroon ${
                tab === s.id
                  ? 'border-maroon bg-[#68151c] text-white'
                  : 'border-[#eadfce] bg-white text-stone-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={tab === s.id ? 'text-rose-100' : 'text-stone-400'}>
                  <Ikon nama={s.icon} />
                </span>
                <span className="text-2xl font-bold">
                  {hitung(s.id)}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium">{s.label}</p>
            </button>
          ))}
        </div>
      </section> */}

      {/* Filter */}
      <section className="space-y-3">
        <h2 className="font-semibold text-stone-800">Daftar Aspirasi</h2>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            className={`${inputCls} sm:max-w-md`}
            placeholder="Cari judul, isi, atau nama..."
            value={cari}
            onChange={e => setCari(e.target.value)}
          />

          <select
            className={`${inputCls} sm:max-w-xs`}
            value={kategori}
            onChange={e => setKategori(e.target.value)}
          >
            <option value="semua">Semua kategori</option>
            {KATEGORI_ASPIRASI.map(k => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {statistik.map(s => (
            <button
              key={s.id}
              onClick={() => setTab(s.id)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium ${
                tab === s.id
                  ? 'bg-[#68151c] text-white'
                  : 'border border-[#eadfce] bg-white text-stone-600 hover:text-maroon'
              }`}
            >
              {s.id === 'semua' ? 'Semua' : s.label}
              <span className="ml-1.5 opacity-75">
                ({hitung(s.id)})
              </span>
            </button>
          ))}
        </div>
      </section>

      {galat && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {galat}
        </p>
      )}

      {memuat ? (
        <p className="py-12 text-center text-sm text-stone-500">
          Memuat data aspirasi...
        </p>
      ) : !galat ? (
        <TabelAspirasi daftar={tampil} onBuka={setPilih} />
      ) : null}

      {pilih && (
        <DetailAspirasi
          key={pilih.id}
          item={pilih}
          onTutup={() => setPilih(null)}
          onSimpan={simpan}
          onEdit={item => setForm({ item })}
          onHapus={setHapus}
        />
      )}

      {form && (
        <Modal
          judul={form.item ? 'Edit aspirasi' : 'Tambah aspirasi'}
          onTutup={() => setForm(null)}
        >
          <FormAspirasiAdmin
            awal={form.item}
            onSimpan={simpanForm}
            onBatal={() => setForm(null)}
          />
        </Modal>
      )}

      {hapus && (
        <Konfirmasi
          judul="Hapus aspirasi?"
          busy={busyHapus}
          onBatal={() => setHapus(null)}
          onOk={konfirmHapus}
          teks={`Aspirasi "${hapus.judul}" akan dihapus permanen beserta tanggapannya, dan tidak bisa dikembalikan.`}
        />
      )}
    </div>
  )
}
