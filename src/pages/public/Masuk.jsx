import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field, { inputCls } from '../../components/ui/Field'

export default function Masuk() {
  const { loading, session, role, signIn, signOut } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [galat, setGalat] = useState('')
  const [busy, setBusy] = useState(false)

  // Sudah login dan punya peran: langsung ke dashboard.
  useEffect(() => {
    if (!loading && session && role) nav('/admin', { replace: true })
  }, [loading, session, role, nav])

  const masuk = async () => {
    setGalat('')
    setBusy(true)
    const { error } = await signIn(email.trim(), pw)
    setBusy(false)
    if (error) setGalat('Email atau password salah.')
  }

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-1 text-3xl font-bold text-maroon">Masuk Admin</h1>
      <p className="mb-6 text-stone-600">Khusus pengurus BEM yang sudah diberi akun.</p>

      {!supabase ? <PesanKonfigurasi /> : session && !role && !loading ? (
        <Card className="space-y-3">
          <p className="font-semibold">Akunmu belum diberi peran.</p>
          <p className="text-sm text-stone-600">Hubungi Super Admin agar akun {session.user.email} diberi peran.</p>
          <Button variant="outline" onClick={signOut}>Keluar</Button>
        </Card>
      ) : (
        <Card className="space-y-4 !p-6">
          <Field label="Email"><input type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" /></Field>
          <Field label="Password">
            <input type="password" className={inputCls} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password"
              onKeyDown={(e) => e.key === 'Enter' && masuk()} />
          </Field>
          {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
          <Button onClick={masuk} disabled={busy || !email || !pw} className="w-full">{busy ? 'Memeriksa...' : 'Masuk'}</Button>
        </Card>
      )}
    </div>
  )
}
