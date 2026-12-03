import { useState } from 'react'
import { VARIASI } from '../../data/logo'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

// Kiri: tampilan besar variasi terpilih (bisa diunduh). Kanan: pilihan variasi dengan ukuran seragam.
// Semua gambar berada di kotak bertinggi tetap dan diisi dengan object-contain,
// sehingga tidak ada gambar yang melebar keluar kotak.
export default function VariasiLogo() {
  const [i, setI] = useState(0)
  const v = VARIASI[i]

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal><SectionTitle>Variasi Logo</SectionTitle></Reveal>
      <div className="grid items-stretch gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-sand shadow-sm">
            <div className="relative h-80 flex-1 sm:h-96">
              <img key={v.id} src={v.gambar} alt={v.judul}
                className="animate-page absolute inset-0 h-full w-full object-contain p-8" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 bg-maroon px-6 py-4 text-white">
              <div>
                <p className="font-semibold">{v.judul}</p>
                <p className="text-sm text-rose-100">{v.deskripsi}</p>
              </div>
              <a href={v.gambar} download={`logo-bem-uhn-${v.id}.png`}
                className="rounded-lg bg-sand px-4 py-2 text-sm font-semibold text-maroon transition duration-300 hover:-translate-y-0.5 hover:brightness-95">
                Unduh PNG
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-2">
          <ul className="grid h-full grid-cols-2 gap-3 lg:grid-rows-3">
            {VARIASI.map((x, idx) => (
              <li key={x.id} className="min-h-0">
                <button onClick={() => setI(idx)} aria-pressed={idx === i}
                  className={`flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 p-3 transition duration-300 ${
                    idx === i ? 'border-maroon bg-white shadow-md' : 'border-transparent bg-sand hover:-translate-y-0.5 hover:border-maroon/40'
                  }`}>
                  <span className="relative block h-28 w-full">
                    <img src={x.gambar} alt="" className="absolute inset-0 h-full w-full object-contain" />
                  </span>
                  <span className="text-center text-xs font-medium text-maroon">{x.judul}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
