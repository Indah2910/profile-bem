import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'

// Mengganti password akun yang sedang login.
export default function FormPassword() {
  const [pw, setPw] = useState('')
  const [ulang, setUlang] = useState('')
  const [galat, setGalat] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  const simpan = async () => {
    setOk(false)
    if (pw.length < 8) return setGalat('Password minimal 8 karakter.')
    if (pw !== ulang) return setGalat('Kedua password belum sama.')
    setGalat('')
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password: pw })
    setBusy(false)
    if (error) return setGalat('Gagal mengganti password. Coba masuk ulang lalu ulangi.')
    setPw('')
    setUlang('')
    setOk(true)
  }

  return (
    <div className="space-y-4">
      <Field label="Password baru"><input type="password" className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /></Field>
      <Field label="Ulangi password baru"><input type="password" className={inputCls} value={ulang} onChange={(e) => setUlang(e.target.value)} autoComplete="new-password" /></Field>
      {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
      {ok && <p className="rounded-lg bg-green-50 p-3 text-sm text-green-900">Password berhasil diganti.</p>}
      <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan password'}</Button>
    </div>
  )
}
