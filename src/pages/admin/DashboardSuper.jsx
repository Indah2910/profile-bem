
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../context/AuthContext'
import { ROLE_LABEL, MENU_SUPER } from '../../data/peran'
import { ambilSemua } from '../../services/aspirasi'
import { ambilDaftar } from '../../services/beritaAcara'
import useStruktur from '../../hooks/useStruktur'
import RingkasanAspirasi from '../../components/admin/RingkasanAspirasi'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Card from '../../components/ui/Card'

// Pintasan mengikuti menu yang sudah tersedia.
const PINTASAN = MENU_SUPER
  .flatMap((m) => m.anak ?? [m])
  .filter((m) => !m.akhir && m.label !== 'Akun Saya')
  // menu yang punya submenu diarahkan ke submenu pertamanya
  .map((m) => (m.to ? m : { ...m, to: m.anak[0].to }))

// Ikon SVG agar tidak membutuhkan library tambahan.
const IKON = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  building: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M9 21V9h6v12M7 8h2m6 0h2M7 12h1m8 0h1" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" />
    </>
  ),
  message: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8 11h8m-8 4h5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8m-8 4h8" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 2 2 0 0 1 1.7-3h1.1A4.5 4.5 0 0 0 22 10.5C22 6.4 17.5 3 12 3Z" />
      <circle cx="7.5" cy="10" r="1" />
      <circle cx="11" cy="7" r="1" />
      <circle cx="16" cy="8" r="1" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L8 11.3a16 16 0 0 0 4.7 4.7l1.9-1.9a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  arrow: (
    <>
      <path d="M7 17 17 7M7 7h10v10" />
    </>
  ),
}

function Ikon({ nama, className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {IKON[nama] || IKON.file}
    </svg>
  )
}

function ikonMenu(label) {
  const nama = label.toLowerCase()

  if (nama.includes('aspirasi')) return 'message'
  if (nama.includes('slide')) return 'image'
  if (nama.includes('tentang') || nama.includes('visi')) return 'file'
  if (nama.includes('logo') || nama.includes('kabinet')) return 'palette'
  if (nama.includes('pengurus')) return 'users'
  if (nama.includes('kontak')) return 'phone'
  if (nama.includes('admin')) return 'shield'

  return 'file'
}

const DESKRIPSI_MENU = {
  'Aspirasi': 'Pantau dan tindak lanjuti aspirasi mahasiswa.',
  'Slide Beranda': 'Atur tampilan slide halaman utama website.',
  'Tentang, Visi, Misi': 'Kelola profil, visi, dan misi organisasi.',
  'Logo dan Kabinet': 'Atur identitas visual dan informasi kabinet.',
  'Kepengurusan': 'Kelola data pimpinan dan anggota BEM.',
  'Kontak': 'Perbarui informasi kontak resmi BEM.',
  'Daftar Admin': 'Kelola akun administrator website.',
  'Berita Acara': 'Kelola arsip dokumentasi kegiatan.',
}

export default function DashboardSuper() {
  const [daftar, setDaftar] = useState([])

  const [totalBerita, setTotalBerita] = useState('...')
  const { nama, role } = useAuth()
  const { pimpinan, kementerian, memuat } = useStruktur()

  useEffect(() => {
  if (!supabase) return
  ambilSemua().then(setDaftar).catch(() => {})
  ambilDaftar()
    .then((d) => setTotalBerita(d.length))
    .catch(() => setTotalBerita('-'))
}, [])

  // Menghitung seluruh pimpinan, anggota pendamping,
  // menteri, dan anggota kementerian.
  const statistik = useMemo(() => {
    const daftarPimpinan = Object.values(pimpinan || {})

    const jumlahPimpinan = daftarPimpinan.reduce(
      (total, orang) => total + 1 + (orang.anggota?.length || 0),
      0
    )

    const jumlahKementerian = (kementerian || []).reduce(
      (total, k) => total + 1 + (k.anggota?.length || 0),
      0
    )

    const jumlahProker = [
      ...daftarPimpinan,
      ...(kementerian || []),
    ].reduce(
      (total, grup) => total + (grup.proker?.length || 0),
      0
    )

    return {
      anggota: jumlahPimpinan + jumlahKementerian,
      kementerian: kementerian?.length || 0,
      proker: jumlahProker,
    }
  }, [pimpinan, kementerian])

  if (!supabase) return <PesanKonfigurasi />

  const namaAdmin = nama || 'Admin'
  const roleLabel = ROLE_LABEL[role] || role || 'Administrator'

  const statistikUtama = [
    {
      label: 'Total Anggota BEM',
      nilai: memuat ? '...' : statistik.anggota,
      keterangan: 'Seluruh pimpinan dan pengurus',
      ikon: 'users',
      warna: 'bg-rose-50 text-[#68151c]',
    },
    {
      label: 'Kementerian',
      nilai: memuat ? '...' : statistik.kementerian,
      keterangan: 'Unit organisasi kabinet',
      ikon: 'building',
      warna: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Program Kerja',
      nilai: memuat ? '...' : statistik.proker,
      keterangan: 'Program kerja terdaftar',
      ikon: 'briefcase',
      warna: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'Total Aspirasi',
      nilai: daftar.length,
      keterangan: 'Aspirasi yang masuk',
      ikon: 'message',
      warna: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Total Berita Acara',
      nilai: totalBerita,
      keterangan: 'Arsip kegiatan tersimpan',
      ikon: 'file',
      warna: 'bg-violet-50 text-violet-700',
    },
  ]

  return (
    <div className="space-y-8 pb-8">

      {/* Welcome banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#4c1017] via-[#64151e] to-[#861f2b] p-6 text-white shadow-sm sm:p-8">

        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full border-[30px] border-white/5" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-rose-100">
            <Ikon nama="shield" className="h-4 w-4" />
            Dashboard Super Admin
          </div>

          <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
            Halo, {namaAdmin}!
          </h1>

          <p className="mt-2 text-sm font-medium text-rose-100">
            {roleLabel}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
            Selamat datang kembali di Dashboard BEM Universitas Harkat Negeri.
            Pantau perkembangan organisasi dan kelola informasi website
            BEM melalui satu tempat.
          </p>
        </div>
      </section>

      {/* Statistik organisasi */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-stone-800">
            Gambaran Organisasi
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Informasi umum mengenai kondisi BEM saat ini.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistikUtama.map((item) => (
            <Card
              key={item.label}
              className="group transition duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-stone-500">
                    {item.label}
                  </p>

                  <p className="mt-3 text-3xl font-bold tracking-tight text-[#68151c]">
                    {item.nilai}
                  </p>

                  <p className="mt-2 text-xs text-stone-400">
                    {item.keterangan}
                  </p>
                </div>

                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.warna}`}>
                  <Ikon nama={item.ikon} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>


      {/* Pintasan */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-stone-800">
            Pusat Pengelolaan
          </h2>
          <p className="mt-1 text-sm text-stone-500">
            Akses cepat untuk mengelola konten dan administrasi website.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {PINTASAN.map((p) => {
            const ikon = ikonMenu(p.label)

            return (
              <Link
                key={p.to}
                to={p.to}
                className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68151c] focus-visible:ring-offset-2"
              >
                <Card className="flex h-full items-center gap-4 transition duration-200 group-hover:-translate-y-1 group-hover:border-[#d7b5b8] group-hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f8eeee] text-[#68151c] transition group-hover:bg-[#68151c] group-hover:text-white">
                    <Ikon nama={ikon} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-stone-800 transition group-hover:text-[#68151c]">
                      {p.label}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-stone-500">
                      {DESKRIPSI_MENU[p.label] || 'Kelola informasi website BEM.'}
                    </p>
                  </div>

                  <div className="shrink-0 text-stone-400 transition group-hover:translate-x-1 group-hover:text-[#68151c]">
                    <Ikon nama="arrow" className="h-5 w-5" />
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Footer informasi */}
      <div className="flex items-center gap-2 border-t border-stone-200 pt-5 text-xs text-stone-400">
        <Ikon nama="shield" className="h-4 w-4" />
        <p>
          Panel pengelolaan BEM Universitas Harkat Negeri.
          Gunakan akses administrator dengan bijak.
        </p>
      </div>

    </div>
  )
}
