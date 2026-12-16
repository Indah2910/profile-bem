
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'

export default function Masuk() {
  const { loading, session, role, signIn, signOut } = useAuth()
  const nav = useNavigate()

  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [lihatPw, setLihatPw] = useState(false)
  const [galat, setGalat] = useState('')
  const [busy, setBusy] = useState(false)

  // Jika sudah login dan memiliki peran, arahkan ke dashboard.
  useEffect(() => {
    if (!loading && session && role) {
      nav('/admin', { replace: true })
    }
  }, [loading, session, role, nav])

  // Proses login.
  const masuk = async (e) => {
    e.preventDefault()

    if (busy || !email.trim() || !pw) return

    setGalat('')
    setBusy(true)

    try {
      const { error } = await signIn(email.trim(), pw)

      if (error) {
        setGalat('Email atau password salah. Silakan periksa kembali.')
      }
    } catch {
      setGalat('Terjadi kesalahan. Silakan coba beberapa saat lagi.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="relative flex min-h-[calc(100svh-96px)] items-center justify-center overflow-hidden bg-[#F8F3E9] px-4 py-5">

      {/* Dekorasi Background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#E8D6BC]/40 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#D8B78D]/20 blur-3xl" />

      {/* Container Utama */}
      <div className="relative mx-auto w-full max-w-4xl">

        {/* Konfigurasi Supabase */}
        {!supabase ? (

          <div className="mx-auto w-full max-w-xl">
            <PesanKonfigurasi />
          </div>

        ) : session && !role && !loading ? (

          /* Akun Belum Memiliki Role */
          <div className="mx-auto w-full max-w-md rounded-2xl border border-[#E9DFCF] bg-white p-7 shadow-xl">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8E9E8] text-[#64151C]">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4m0 4h.01" />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-[#64151C]">
              Akun Belum Memiliki Peran
            </h2>

            <p className="mt-3 text-sm leading-7 text-stone-600">
              Akun <strong>{session.user.email}</strong> belum mendapatkan
              hak akses administrator. Silakan hubungi Super Admin BEM UHN.
            </p>

            <button
              onClick={signOut}
              className="mt-6 rounded-xl border border-[#64151C] px-6 py-3 text-sm font-semibold text-[#64151C] transition hover:bg-[#64151C] hover:text-white"
            >
              Keluar dari Akun
            </button>

          </div>

        ) : (

          /* Halaman Login */
          <div className="grid w-full overflow-hidden rounded-2xl border border-[#E8DDCC] bg-white shadow-[0_20px_50px_rgba(65,28,25,0.10)] lg:grid-cols-2">

            {/* PANEL KIRI - SELAMAT DATANG */}
            <div className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#501619] via-[#64191E] to-[#390F12] p-7 text-white sm:p-9">

              {/* Ornamen Background */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />

              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />

              <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/[0.035]" />

              <div className="relative z-10">

                {/* Label */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6B46E]/40 bg-[#D6B46E]/10 px-4 py-2">

                  <span className="h-2 w-2 rounded-full bg-[#E8C778]" />

                  <span className="text-[10px] font-semibold tracking-[2px] text-[#E8C778]">
                    ADMINISTRATOR PORTAL
                  </span>

                </div>

                {/* Judul */}
                <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  Selamat Datang

                  <span className="mt-2 block text-[#E4C17D]">
                    Kembali!
                  </span>
                </h1>

                {/* Deskripsi */}
                <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">
                  Ruang pengelolaan informasi, kepengurusan, dan aspirasi
                  Badan Eksekutif Mahasiswa Universitas Harkat Negeri.
                </p>

                {/* Informasi Keamanan */}
                <div className="mt-9 flex items-center gap-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D6B46E]/30 bg-[#D6B46E]/10 text-[#E8C778]">

                    <svg
                      width="21"
                      height="21"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>

                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Akses Terlindungi
                    </p>

                    <p className="text-xs text-white/55">
                      Khusus pengurus BEM yang telah memiliki akun.
                    </p>
                  </div>

                </div>

              </div>

              {/* Copyright */}
              <p className="relative z-10 mt-10 text-[10px] tracking-wide text-white/40">
                © {new Date().getFullYear()} BEM Universitas Harkat Negeri
              </p>

            </div>

            {/* PANEL KANAN - FORM LOGIN */}
            <div className="flex items-center justify-center bg-white px-6 py-7 sm:px-9 sm:py-8">

              <div className="w-full max-w-sm">

                {/* Judul Form */}
                <div className="mb-7">

                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8EDEC] text-[#64151C]">

                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>

                  </div>

                  <h2 className="text-2xl font-extrabold tracking-tight text-[#59171C]">
                    Masuk Admin
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-stone-500">
                    Silakan masukkan email dan password akun administrator
                    untuk melanjutkan.
                  </p>

                </div>


                {/* Form */}
                <form onSubmit={masuk} className="space-y-5">

                  {/* EMAIL */}
                  <div>

                    <label className="mb-2 block text-sm font-semibold text-[#39272A]">
                      Alamat Email
                    </label>

                    <div className="group flex items-center gap-3 rounded-xl border border-[#E8DFD2] bg-[#FFFEFC] px-4 transition focus-within:border-[#8C343B] focus-within:ring-4 focus-within:ring-[#64151C]/10">

                      <svg
                        className="shrink-0 text-stone-400 group-focus-within:text-[#64151C]"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>

                      <input
                        type="email"
                        placeholder="Masukkan email"
                        className="h-12 w-full bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                        required
                      />

                    </div>

                  </div>


                  {/* PASSWORD */}
                  <div>

                    <label className="mb-2 block text-sm font-semibold text-[#39272A]">
                      Password
                    </label>

                    <div className="group flex items-center gap-3 rounded-xl border border-[#E8DFD2] bg-[#FFFEFC] px-4 transition focus-within:border-[#8C343B] focus-within:ring-4 focus-within:ring-[#64151C]/10">

                      {/* Ikon Gembok */}
                      <svg
                        className="shrink-0 text-stone-400 group-focus-within:text-[#64151C]"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      >
                        <rect x="4" y="10" width="16" height="11" rx="2" />
                        <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                      </svg>

                      {/* Input Password */}
                      <input
                        type={lihatPw ? 'text' : 'password'}
                        placeholder="Masukkan password"
                        className="h-12 min-w-0 w-full bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
                        value={pw}
                        onChange={(e) => setPw(e.target.value)}
                        autoComplete="current-password"
                        required
                      />

                      {/* Tombol Lihat / Sembunyikan Password */}
                      <button
                        type="button"
                        onClick={() => setLihatPw(!lihatPw)}
                        aria-label={
                          lihatPw
                            ? 'Sembunyikan password'
                            : 'Lihat password'
                        }
                        title={
                          lihatPw
                            ? 'Sembunyikan password'
                            : 'Lihat password'
                        }
                        className="shrink-0 rounded-lg p-2 text-stone-400 transition hover:bg-[#F8EDEC] hover:text-[#64151C] focus:outline-none focus:ring-2 focus:ring-[#64151C]/30"
                      >

                        {lihatPw ? (

                          /* Ikon Mata Tertutup */
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <path d="M3 3l18 18" />
                            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                            <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 4.5 10 7-.5 1.3-1.5 2.7-3 3.8" />
                            <path d="M6.2 6.2C3.8 7.7 2.5 10 2 12c1 2.5 5 7 10 7 1 0 2-.2 2.9-.5" />
                          </svg>

                        ) : (

                          /* Ikon Mata Terbuka */
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>

                        )}

                      </button>

                    </div>

                  </div>


                  {/* PESAN ERROR */}
                  {galat && (

                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                    >

                      <svg
                        className="mt-0.5 shrink-0"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4m0 4h.01" />
                      </svg>

                      <p>{galat}</p>

                    </div>

                  )}


                  {/* BUTTON LOGIN */}
                  <button
                    type="submit"
                    disabled={busy || !email.trim() || !pw}
                    className="flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#64151C] to-[#811F27] px-5 text-sm font-bold text-white shadow-lg shadow-[#64151C]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#64151C]/25 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >

                    {busy ? (

                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                        Memeriksa Akun...
                      </>

                    ) : (

                      <>
                        Masuk ke Dashboard

                        <svg
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M5 12h14m-7-7 7 7-7 7" />
                        </svg>
                      </>

                    )}

                  </button>

                </form>


                {/* Footer Form */}
                <div className="mt-7 border-t border-[#F0EAE1] pt-5">

                  <div className="flex items-center justify-center gap-2 text-xs text-stone-400">

                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>

                    Sistem Keamanan BEM UHN

                  </div>

                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}
