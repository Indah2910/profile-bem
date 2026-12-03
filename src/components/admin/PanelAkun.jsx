import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { ROLE_LABEL } from '../../data/peran'
import { ambilAkun, cabutPeran, simpanPeran } from '../../services/akun'
import Card from '../ui/Card'
import Pill from '../ui/Pill'
import { inputCls } from '../ui/Field'

function BarisAkun({ a, sayaId, onUbah }) {
  const [nama, setNama] = useState(a.nama ?? '')
  const [role, setRole] = useState(a.role ?? 'aspirasi')
  const [busy, setBusy] = useState(false)
  const saya = a.id === sayaId

  const jalankan = async (fn) => { setBusy(true); try { await fn(); await onUbah() } finally { setBusy(false) } }

  return (
    <tr className="border-t border-rose-100 align-middle">
      <td className="px-4 py-3">
        <p className="font-medium">{a.email}</p>
        {!a.role && <Pill nada="bad">Belum diberi peran</Pill>}
      </td>
      <td className="px-4 py-3"><input className={`${inputCls} !py-1.5`} value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama pengurus" /></td>
      <td className="px-4 py-3">
        <select className={`${inputCls} !py-1.5`} value={role} onChange={(e) => setRole(e.target.value)} disabled={saya}>
          {Object.entries(ROLE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </td>
      <td className="whitespace-nowrap px-4 py-3">
        <button disabled={busy || nama.trim().length < 2} onClick={() => jalankan(() => simpanPeran({ id: a.id, nama: nama.trim(), role }))}
          className="rounded-lg bg-maroon px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-40">
          {a.role ? 'Simpan' : 'Beri peran'}
        </button>
        {a.role && !saya && (
          <button disabled={busy} onClick={() => confirm('Cabut peran akun ini? Akun tidak bisa lagi membuka dashboard.') && jalankan(() => cabutPeran(a.id))}
            className="ml-2 rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-40">
            Cabut
          </button>
        )}
      </td>
    </tr>
  )
}

export default function PanelAkun() {
  const { session } = useAuth()
  const [akun, setAkun] = useState([])
  const [galat, setGalat] = useState('')

  const muat = useCallback(async () => {
    try { setAkun(await ambilAkun()); setGalat('') }
    catch { setGalat('Daftar akun gagal dimuat. Pastikan fungsi daftar_akun sudah dibuat lewat schema.sql.') }
  }, [])
  useEffect(() => { muat() }, [muat])

  return (
    <Card className="!p-0">
      <div className="p-5">
        <h3 className="text-lg">Akun dan peran</h3>
        <p className="text-sm text-stone-600">
          Buat akun baru di Supabase (Authentication, Users, Add user). Akun itu otomatis muncul di sini untuk diberi peran.
        </p>
      </div>
      {galat && <p className="mx-5 mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              {['Akun', 'Nama', 'Peran', ''].map((h) => <th key={h} className="px-4 py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>{akun.map((a) => <BarisAkun key={a.id + (a.role ?? '')} a={a} sayaId={session.user.id} onUbah={muat} />)}</tbody>
        </table>
      </div>
    </Card>
  )
}
