import { useState } from 'react'
import { ANATOMI, LAMBANG } from '../../data/logo'
import Reveal from '../ui/Reveal'

const REDUP = 'opacity-15'

function Panggung({ item }) {
  if (item.fokus) {
    return (
      <div className="relative h-full w-full" role="img" aria-label={item.judul}>
        <img src={LAMBANG.atas} alt="" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${item.fokus === 'bawah' ? REDUP : 'opacity-100'}`} />
        <img src={LAMBANG.bawah} alt="" className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${item.fokus === 'atas' ? REDUP : 'opacity-100'}`} />
        {/* garis sumbu untuk menunjukkan keseimbangan kiri dan kanan */}
        <span className={`absolute inset-y-2 left-1/2 border-l-2 border-dashed border-maroon/40 transition-opacity duration-700 ${item.fokus === 'semua' ? 'opacity-100' : 'opacity-0'}`} />
      </div>
    )
  }
  return <img key={item.id} src={item.gambar} alt={item.judul} className="animate-page max-h-full max-w-full object-contain" />
}

// Kiri: panggung logo (bagian yang dibahas disorot). Kanan: daftar yang bisa dibuka satu per satu.
export default function AnatomiLogo() {
  const [aktif, setAktif] = useState(ANATOMI[0].id)
  const item = ANATOMI.find((a) => a.id === aktif)

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <Reveal className="lg:sticky lg:top-28">
        <div className="mx-auto grid aspect-square w-full max-w-md place-items-center rounded-3xl bg-sand p-10 shadow-2xl">
          <Panggung item={item} />
        </div>
        <p className="mt-3 text-center text-sm text-rose-100">Pilih salah satu unsur untuk melihat maknanya</p>
      </Reveal>

      <Reveal delay={150}>
        <ul className="space-y-3">
          {ANATOMI.map((a, i) => {
            const buka = a.id === aktif
            return (
              <li key={a.id} className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${buka ? 'border-sand bg-white/10' : 'border-white/15 hover:border-white/40'}`}>
                <button onClick={() => setAktif(a.id)} aria-expanded={buka} className="flex w-full items-center gap-4 px-5 py-4 text-left">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-semibold transition-colors duration-300 ${buka ? 'bg-sand text-maroon' : 'bg-white/10 text-sand'}`}>{i + 1}</span>
                  <span className="font-semibold text-white">{a.judul}</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-out ${buka ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 pl-[4.25rem] leading-relaxed text-rose-100">{a.teks}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </Reveal>
    </div>
  )
}
