
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'

export default function FormPassword() {
  const [pw, setPw] = useState('')
  const [ulang, setUlang] = useState('')
  const [galat, setGalat] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)
  const [lihatPw, setLihatPw] = useState(false)
  const [lihatUlang, setLihatUlang] = useState(false)

  const syaratTerpenuhi = pw.length >= 8
  const passwordCocok = pw.length > 0 && pw === ulang

  const simpan = async () => {
    setOk(false)
    setGalat('')

    if (!pw || !ulang) {
      return setGalat('Semua kolom password wajib diisi.')
    }

    if (pw.length < 8) {
      return setGalat('Password minimal 8 karakter.')
    }

    if (pw !== ulang) {
      return setGalat('Kedua password belum sama.')
    }

    setBusy(true)

    try {
      const { error } = await supabase.auth.updateUser({
        password: pw,
      })

      if (error) {
        setGalat(error.message || 'Gagal mengganti password.')
        return
      }

      setPw('')
      setUlang('')
      setOk(true)
    } catch {
      setGalat('Terjadi kesalahan. Silakan coba kembali.')
    } finally {
      setBusy(false)
    }
  }

  const inputPassword = (value, setter, visible, toggle, label) => (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        className={`${inputCls} pr-20`}
        placeholder="Masukkan password"
        value={value}
        onChange={(e) => {
          setter(e.target.value)
          setGalat('')
          setOk(false)
        }}
        autoComplete="new-password"
        aria-label={label}
      />

      <button
        type="button"
        onClick={() => toggle(!visible)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-stone-500 transition hover:text-[#68151c]"
      >
        {visible ? 'Sembunyikan' : 'Lihat'}
      </button>
    </div>
  )

  return (
    <div className="space-y-5">

      {/* Password baru */}
      <Field label="Password baru">
        {inputPassword(
          pw,
          setPw,
          lihatPw,
          setLihatPw,
          'Password baru'
        )}
      </Field>

      {/* Persyaratan password */}
      <div className="flex items-center gap-2 text-xs">
        <span className={`flex h-5 w-5 items-center justify-center rounded-full ${
          syaratTerpenuhi
            ? 'bg-emerald-100 text-emerald-700'
            : 'bg-stone-100 text-stone-400'
        }`}>
          {syaratTerpenuhi ? '✓' : '8'}
        </span>

        <span className={syaratTerpenuhi ? 'text-emerald-700' : 'text-stone-500'}>
          Minimal 8 karakter
        </span>
      </div>

      {/* Konfirmasi password */}
      <Field label="Ulangi password baru">
        {inputPassword(
          ulang,
          setUlang,
          lihatUlang,
          setLihatUlang,
          'Ulangi password baru'
        )}
      </Field>

      {/* Status kecocokan */}
      {ulang.length > 0 && (
        <p className={`flex items-center gap-2 text-xs font-medium ${
          passwordCocok ? 'text-emerald-700' : 'text-rose-700'
        }`}>
          <span>{passwordCocok ? '✓' : '!'}</span>
          {passwordCocok
            ? 'Password sudah cocok.'
            : 'Password belum cocok.'}
        </p>
      )}

      {/* Pesan error */}
      {galat && (
        <div className="flex items-start gap-3 rounded-xl border border-rose-100 bg-rose-50 p-4">
          <span className="font-bold text-rose-600">!</span>
          <p className="text-sm text-rose-800">{galat}</p>
        </div>
      )}

      {/* Pesan berhasil */}
      {ok && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
          <span className="font-bold text-emerald-600">✓</span>
          <div>
            <p className="text-sm font-semibold text-emerald-900">
              Password berhasil diperbarui!
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              Password akun Anda sudah berhasil diubah.
            </p>
          </div>
        </div>
      )}

      {/* Tombol simpan */}
      <div className="border-t border-stone-100 pt-5">
        <Button
          onClick={simpan}
          disabled={busy}
        >
          {busy ? 'Menyimpan...' : 'Simpan password'}
        </Button>

        <p className="mt-3 text-xs leading-relaxed text-stone-400">
          Pastikan password baru Anda mudah diingat oleh diri sendiri
          dan tidak diketahui orang lain.
        </p>
      </div>

    </div>
  )
}
