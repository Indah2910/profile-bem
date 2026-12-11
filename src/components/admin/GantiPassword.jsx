import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'
import Modal from '../ui/Modal'

// Setiap admin bisa mengganti password akunnya sendiri.
export default function GantiPassword({ onTutup }) {
  const [pw, setPw] = useState('')
  const [ulang, setUlang] = useState('')
  const [galat, setGalat] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  const simpan = async () => {
    if (pw.length < 8) return setGalat('Password minimal 8 karakter.')
    if (pw !== ulang) return setGalat('Kedua password belum sama.')
    setGalat('')
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password: pw })
    setBusy(false)
    if (error) return setGalat('Gagal mengganti password. Coba masuk ulang lalu ulangi.')
    setOk(true)
  }

  return (
    <Modal judul="Ganti password" onTutup={onTutup} lebar="max-w-md">
      {ok ? (
        <div className="space-y-4">
          <p className="rounded-xl bg-green-50 p-4 text-sm text-green-900">Password berhasil diganti.</p>
          <div className="flex justify-end"><Button onClick={onTutup}>Tutup</Button></div>
        </div>
      ) : (
        <div className="space-y-4">
          <Field label="Password baru"><input type="password" className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /></Field>
          <Field label="Ulangi password baru"><input type="password" className={inputCls} value={ulang} onChange={(e) => setUlang(e.target.value)} autoComplete="new-password" /></Field>
          {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onTutup}>Batal</Button>
            <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Button>
          </div>
        </div>
      )}
    </Modal>
  )
}
