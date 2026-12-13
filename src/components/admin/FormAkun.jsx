import { useState } from 'react'
import { ROLE_KETERANGAN, ROLE_LABEL } from '../../data/peran'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'

const acak = () => {
  const huruf = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
  return Array.from(crypto.getRandomValues(new Uint32Array(12)), (x) => huruf[x % huruf.length]).join('')
}

// mode 'buat': akun baru. mode 'ubah': ubah nama, peran, atau atur ulang password.
export default function FormAkun({ mode, akun, onSimpan, onSelesai }) {
  const [f, setF] = useState({ email: akun?.email ?? '', nama: akun?.nama ?? '', role: akun?.role ?? 'aspirasi', password: '' })
  const [lihat, setLihat] = useState(mode === 'buat')
  const [galat, setGalat] = useState({})
  const [pesan, setPesan] = useState('')
  const [busy, setBusy] = useState(false)
  const [hasil, setHasil] = useState(null)
  const [disalin, setDisalin] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const simpan = async () => {
    const g = {}
    if (mode === 'buat' && !/^\S+@\S+\.\S+$/.test(f.email)) g.email = 'Format email belum benar.'
    if (f.nama.trim().length < 2) g.nama = 'Nama minimal 2 karakter.'
    if ((mode === 'buat' || f.password) && f.password.length < 8) g.password = 'Password minimal 8 karakter.'
    setGalat(g)
    if (Object.keys(g).length) return

    setBusy(true)
    setPesan('')
    try {
      await onSimpan({ email: f.email.trim(), nama: f.nama.trim(), role: f.role, password: f.password || undefined })
      if (mode === 'buat') setHasil({ email: f.email.trim(), password: f.password })
      else onSelesai()
    } catch (e) {
      setPesan(e.message)
    }
    setBusy(false)
  }

  const salin = async () => {
    try { await navigator.clipboard.writeText(`Email: ${hasil.email}\nPassword: ${hasil.password}`) } catch { /* abaikan */ }
    setDisalin(true)
    setTimeout(() => setDisalin(false), 1500)
  }

  if (hasil) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl bg-green-50 p-4 text-sm text-green-900">Akun admin berhasil dibuat. Berikan data ini ke pengurus lewat jalur yang aman dan minta ia menggantinya lewat menu Ganti password.</p>
        <div className="rounded-xl bg-cream p-4 text-sm">
          <p>Email: <b>{hasil.email}</b></p>
          <p>Password: <b>{hasil.password}</b></p>
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={salin}>{disalin ? 'Tersalin!' : 'Salin'}</Button>
          <Button onClick={onSelesai}>Selesai</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Field label="Email" error={galat.email}>
        <input type="email" className={`${inputCls} disabled:bg-stone-100`} value={f.email} onChange={set('email')} disabled={mode === 'ubah'} autoComplete="off" />
      </Field>
      <Field label="Nama pengurus" error={galat.nama}><input className={inputCls} value={f.nama} onChange={set('nama')} /></Field>
      <Field label="Peran" hint={ROLE_KETERANGAN[f.role]}>
        <select className={inputCls} value={f.role} onChange={set('role')}>
          {Object.entries(ROLE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </Field>
      <Field label={mode === 'buat' ? 'Password' : 'Password baru (opsional)'} error={galat.password}
        hint={mode === 'buat' ? 'Minimal 8 karakter.' : 'Kosongkan jika password tidak diganti.'}>
        <div className="flex gap-2">
          <input type={lihat ? 'text' : 'password'} className={inputCls} value={f.password} onChange={set('password')} autoComplete="new-password" />
          <button type="button" onClick={() => setLihat(!lihat)} className="shrink-0 rounded-xl border border-rose-200 px-3 text-sm transition-colors hover:bg-cream">{lihat ? 'Sembunyi' : 'Lihat'}</button>
          <button type="button" onClick={() => { setF({ ...f, password: acak() }); setLihat(true) }} className="shrink-0 rounded-xl border border-rose-200 px-3 text-sm transition-colors hover:bg-cream">Acak</button>
        </div>
      </Field>
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onSelesai}>Batal</Button>
        <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : mode === 'buat' ? 'Buat akun' : 'Simpan'}</Button>
      </div>
    </div>
  )
}
