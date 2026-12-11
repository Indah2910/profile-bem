import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import { KATEGORI_ASPIRASI, STATUS_ASPIRASI } from '../../data/aspirasi'
import { ambilSemua, hapusAspirasi, kirimAspirasi, perbaruiAspirasi, ubahIsiAspirasi } from '../../services/aspirasi'
import DetailAspirasi from '../../components/admin/DetailAspirasi'
import FormAspirasiAdmin from '../../components/admin/FormAspirasiAdmin'
import RingkasanAspirasi from '../../components/admin/RingkasanAspirasi'
import TabelAspirasi from '../../components/admin/TabelAspirasi'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Button from '../../components/ui/Button'
import { inputCls } from '../../components/ui/Field'
import Konfirmasi from '../../components/ui/Konfirmasi'
import Modal from '../../components/ui/Modal'
import Tabs from '../../components/ui/Tabs'

export default function DashboardAspirasi() {
  const { session } = useAuth()
  const [daftar, setDaftar] = useState([])
  const [memuat, setMemuat] = useState(true)
  const [galat, setGalat] = useState('')
  const [tab, setTab] = useState('semua')
  const [kategori, setKategori] = useState('semua')
  const [cari, setCari] = useState('')
  const [pilih, setPilih] = useState(null)
  const [form, setForm] = useState(null) // { item? } : tanpa item = tambah baru
  const [hapus, setHapus] = useState(null)
  const [busyHapus, setBusyHapus] = useState(false)

  const muat = useCallback(async () => {
    setMemuat(true)
    setGalat('')
    try { setDaftar(await ambilSemua()) }
    catch { setGalat('Data gagal dimuat. Pastikan schema.sql sudah dijalankan dan akunmu punya peran.') }
    setMemuat(false)
  }, [])

  useEffect(() => { if (supabase) muat() }, [muat])

  if (!supabase) return <PesanKonfigurasi />

  // Ubah status dan tanggapan
  const simpan = async (item, patch) => {
    const baru = await perbaruiAspirasi(item.id, { ...patch, userId: session.user.id })
    setDaftar((d) => d.map((x) => (x.id === item.id ? baru : x)))
    setPilih(null)
  }

  // Tambah aspirasi baru atau edit isi aspirasi
  const simpanForm = async (f) => {
    if (form.item) {
      const baru = await ubahIsiAspirasi(form.item.id, f)
      setDaftar((d) => d.map((x) => (x.id === baru.id ? baru : x)))
      setPilih((p) => (p && p.id === baru.id ? baru : p))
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
      setDaftar((d) => d.filter((x) => x.id !== hapus.id))
      setPilih(null)
    } catch { setGalat('Aspirasi gagal dihapus. Coba lagi.') }
    setHapus(null)
    setBusyHapus(false)
  }

  const kata = cari.trim().toLowerCase()
  const tampil = daftar.filter((a) =>
    (tab === 'semua' || a.status === tab) &&
    (kategori === 'semua' || a.kategori === kategori) &&
    `${a.judul} ${a.isi} ${a.nama ?? ''}`.toLowerCase().includes(kata)
  )
  const hitung = (id) => (id === 'semua' ? daftar.length : daftar.filter((a) => a.status === id).length)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-maroon sm:text-3xl">Aspirasi Mahasiswa</h1>
          <p className="text-sm text-stone-600">Klik baris untuk membaca, menanggapi, mengedit, atau menghapus.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={muat} disabled={memuat}>{memuat ? 'Memuat...' : 'Muat ulang'}</Button>
          <Button onClick={() => setForm({})}>+ Tambah aspirasi</Button>
        </div>
      </div>

      <RingkasanAspirasi daftar={daftar} />

      <div className="flex flex-wrap gap-3">
        <input className={`${inputCls} sm:max-w-xs`} placeholder="Cari judul, isi, atau nama..." value={cari} onChange={(e) => setCari(e.target.value)} />
        <select className={`${inputCls} sm:max-w-xs`} value={kategori} onChange={(e) => setKategori(e.target.value)}>
          <option value="semua">Semua kategori</option>
          {KATEGORI_ASPIRASI.map((k) => <option key={k}>{k}</option>)}
        </select>
      </div>

      <Tabs
        items={['semua', ...STATUS_ASPIRASI].map((s) => ({ id: s, label: `${s === 'semua' ? 'Semua' : s} (${hitung(s)})` }))}
        aktif={tab}
        onChange={setTab}
      />

      {galat && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{galat}</p>}
      {!galat && <TabelAspirasi daftar={tampil} onBuka={setPilih} />}

      {pilih && (
        <DetailAspirasi key={pilih.id} item={pilih} onTutup={() => setPilih(null)} onSimpan={simpan}
          onEdit={(item) => setForm({ item })} onHapus={setHapus} />
      )}
      {form && (
        <Modal judul={form.item ? 'Edit aspirasi' : 'Tambah aspirasi'} onTutup={() => setForm(null)}>
          <FormAspirasiAdmin awal={form.item} onSimpan={simpanForm} onBatal={() => setForm(null)} />
        </Modal>
      )}
      {hapus && (
        <Konfirmasi judul="Hapus aspirasi?" busy={busyHapus} onBatal={() => setHapus(null)} onOk={konfirmHapus}
          teks={`Aspirasi "${hapus.judul}" akan dihapus permanen beserta tanggapannya, dan tidak bisa dikembalikan.`} />
      )}
    </div>
  )
}
