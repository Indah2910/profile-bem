import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { ROLE_LABEL } from '../../data/peran'
import { ambilAkun, buatAkun, hapusAkun, ubahAkun } from '../../services/akun'
import { tgl } from '../../utils/tanggal'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Konfirmasi from '../ui/Konfirmasi'
import Modal from '../ui/Modal'
import Pill from '../ui/Pill'
import FormAkun from './FormAkun'

const tombol = 'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40'

// Kelola admin: tambah, lihat, ubah, dan hapus akun.
export default function PanelAkun() {
  const { session } = useAuth()
  const [akun, setAkun] = useState([])
  const [galat, setGalat] = useState('')
  const [form, setForm] = useState(null) // { mode: 'buat' } | { mode: 'ubah', akun }
  const [hapus, setHapus] = useState(null)
  const [busy, setBusy] = useState(false)

  const muat = useCallback(async () => {
    try { setAkun(await ambilAkun()); setGalat('') }
    catch { setGalat('Daftar akun gagal dimuat. Pastikan fungsi daftar_akun sudah dibuat lewat schema.sql.') }
  }, [])
  useEffect(() => { muat() }, [muat])

  const tutupForm = () => { setForm(null); muat() }

  const konfirmHapus = async () => {
    setBusy(true)
    try {
      const r = await hapusAkun(hapus.id)
      setHapus(null)
      await muat()
      if (r?.langsung) setGalat('Peran akun dicabut, tetapi akun login-nya belum dihapus karena fungsi kelola-admin belum terpasang. Hapus akunnya di Supabase: Authentication, Users.')
    }
    catch (e) { setGalat(e.message); setHapus(null) }
    setBusy(false)
  }

  return (
    <Card className="!p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h3 className="text-lg">Akun admin</h3>
          <p className="text-sm text-stone-600">Tambah, ubah, atau hapus pengurus yang boleh masuk ke dashboard.</p>
        </div>
        <Button onClick={() => setForm({ mode: 'buat' })}>+ Tambah admin</Button>
      </div>

      {galat && <p className="mx-5 mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              {['Akun', 'Nama', 'Peran', 'Dibuat', ''].map((h) => <th key={h} className="px-4 py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {akun.map((a) => {
              const saya = a.id === session.user.id
              return (
                <tr key={a.id} className="border-t border-rose-100 align-middle">
                  <td className="px-4 py-3 font-medium">{a.email}{saya && <span className="ml-2 text-xs text-stone-500">(kamu)</span>}</td>
                  <td className="px-4 py-3">{a.nama ?? '-'}</td>
                  <td className="px-4 py-3">{a.role ? <Pill nada={a.role === 'super' ? 'brand' : 'mu'}>{ROLE_LABEL[a.role]}</Pill> : <Pill nada="bad">Belum diberi peran</Pill>}</td>
                  <td className="whitespace-nowrap px-4 py-3">{tgl(a.dibuat)}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <button onClick={() => setForm({ mode: 'ubah', akun: a })} className={`${tombol} border-maroon text-maroon hover:bg-maroon hover:text-white`}>
                      {a.role ? 'Ubah' : 'Beri peran'}
                    </button>
                    <button onClick={() => setHapus(a)} disabled={saya} className={`${tombol} ml-2 border-red-300 text-red-700 hover:bg-red-50`}>Hapus</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {form && (
        <Modal judul={form.mode === 'buat' ? 'Tambah admin' : 'Ubah admin'} onTutup={tutupForm}>
          <FormAkun mode={form.mode} akun={form.akun}
            onSimpan={(d) => (form.mode === 'buat' ? buatAkun(d) : ubahAkun({ id: form.akun.id, ...d }))}
            onSelesai={tutupForm} />
        </Modal>
      )}
      {hapus && (
        <Konfirmasi judul="Hapus akun?" busy={busy} onBatal={() => setHapus(null)} onOk={konfirmHapus}
          teks={`Akun ${hapus.email} akan dihapus permanen dan tidak bisa lagi masuk. Aspirasi yang pernah ia tanggapi tetap ada.`} />
      )}
    </Card>
  )
}
