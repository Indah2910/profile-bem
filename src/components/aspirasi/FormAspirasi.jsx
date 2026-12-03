import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { BATAS, KATEGORI_ASPIRASI } from '../../data/aspirasi'
import { kirimAspirasi } from '../../services/aspirasi'
import PesanKonfigurasi from '../common/PesanKonfigurasi'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'
import Saklar from '../ui/Saklar'

const KOSONG = { kategori: KATEGORI_ASPIRASI[0], judul: '', isi: '', anon: true, nama: '', nim: '', email: '', website: '' }
const JEDA_MS = 60000 // jeda minimal antar kiriman dari perangkat yang sama

const bacaTerakhir = () => { try { return Number(localStorage.getItem('aspirasi_terakhir') || 0) } catch { return 0 } }
const simpanTerakhir = () => { try { localStorage.setItem('aspirasi_terakhir', String(Date.now())) } catch { /* abaikan */ } }

export default function FormAspirasi() {
  const [f, setF] = useState(KOSONG)
  const [galat, setGalat] = useState({})
  const [status, setStatus] = useState('diam') // diam | kirim | berhasil
  const [pesan, setPesan] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  if (!supabase) return <PesanKonfigurasi />

  const validasi = () => {
    const g = {}
    if (f.judul.trim().length < 3) g.judul = 'Judul minimal 3 karakter.'
    if (f.isi.trim().length < BATAS.isiMin) g.isi = `Isi minimal ${BATAS.isiMin} karakter agar bisa ditindaklanjuti.`
    if (!f.anon && f.nama.trim().length < 2) g.nama = 'Nama wajib diisi jika tidak anonim.'
    if (!f.anon && f.email && !/^\S+@\S+\.\S+$/.test(f.email)) g.email = 'Format email belum benar.'
    return g
  }

  const kirim = async () => {
    setPesan('')
    if (f.website) return setStatus('berhasil') // kolom jebakan untuk bot: pura-pura berhasil
    const g = validasi()
    setGalat(g)
    if (Object.keys(g).length) return
    if (Date.now() - bacaTerakhir() < JEDA_MS) return setPesan('Tunggu sebentar sebelum mengirim aspirasi lagi.')

    setStatus('kirim')
    try {
      await kirimAspirasi(f)
      simpanTerakhir()
      setF(KOSONG)
      setStatus('berhasil')
    } catch {
      setStatus('diam')
      setPesan('Aspirasi gagal dikirim. Periksa koneksimu lalu coba lagi.')
    }
  }

  if (status === 'berhasil') {
    return (
      <Card className="animate-page py-10 text-center">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-maroon text-3xl text-white">✓</div>
        <h3 className="text-2xl text-maroon">Terima kasih!</h3>
        <p className="mx-auto mt-2 max-w-sm text-stone-600">Aspirasimu sudah kami terima dan akan dibaca oleh Admin Aspirasi BEM.</p>
        <div className="mt-6"><Button onClick={() => setStatus('diam')}>Kirim aspirasi lain</Button></div>
      </Card>
    )
  }

  return (
    <Card className="space-y-4 !p-6">
      <Saklar aktif={f.anon} onUbah={(v) => setF({ ...f, anon: v })} label="Kirim secara anonim"
        deskripsi={f.anon ? 'Identitasmu tidak disimpan sama sekali.' : 'Nama dan kontakmu hanya terlihat oleh Admin Aspirasi.'} />

      {!f.anon && (
        <div className="animate-page grid gap-4 sm:grid-cols-2">
          <Field label="Nama" error={galat.nama}><input className={inputCls} value={f.nama} onChange={set('nama')} /></Field>
          <Field label="NIM (opsional)"><input className={inputCls} value={f.nim} onChange={set('nim')} /></Field>
          <div className="sm:col-span-2">
            <Field label="Email (opsional)" hint="Diisi bila kamu ingin dihubungi kembali." error={galat.email}>
              <input type="email" className={inputCls} value={f.email} onChange={set('email')} />
            </Field>
          </div>
        </div>
      )}

      <Field label="Kategori">
        <select className={inputCls} value={f.kategori} onChange={set('kategori')}>
          {KATEGORI_ASPIRASI.map((k) => <option key={k}>{k}</option>)}
        </select>
      </Field>

      <Field label="Judul aspirasi" error={galat.judul}>
        <input className={inputCls} maxLength={BATAS.judul} value={f.judul} onChange={set('judul')} placeholder="Ringkas dalam satu kalimat" />
      </Field>

      <Field label="Isi aspirasi" error={galat.isi} hint={`${f.isi.length} / ${BATAS.isi} karakter`}>
        <textarea className={`${inputCls} min-h-36 resize-y`} maxLength={BATAS.isi} value={f.isi} onChange={set('isi')}
          placeholder="Ceritakan masalah atau idemu dengan jelas." />
      </Field>

      {/* Kolom jebakan bot: disembunyikan dari pengguna */}
      <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')}
        className="absolute -left-[9999px] h-0 w-0 opacity-0" name="website" />

      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      <Button onClick={kirim} disabled={status === 'kirim'} className="w-full sm:w-auto">
        {status === 'kirim' ? 'Mengirim...' : 'Kirim aspirasi'}
      </Button>
    </Card>
  )
}
