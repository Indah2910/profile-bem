import { useState } from 'react'
import { TIPOGRAFI, WARNA } from '../../data/logo'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

function KartuWarna({ w }) {
  const [salin, setSalin] = useState(false)
  const salinHex = async () => {
    try { await navigator.clipboard.writeText(w.hex) } catch { /* abaikan jika ditolak browser */ }
    setSalin(true)
    setTimeout(() => setSalin(false), 1500)
  }
  return (
    <Card hover className="h-full overflow-hidden !p-0">
      <button onClick={salinHex} style={{ backgroundColor: w.hex }} aria-label={`Salin ${w.hex}`}
        className={`flex h-36 w-full items-end justify-between p-4 text-left transition-transform duration-300 hover:scale-[1.02] ${w.terang ? 'text-maroon' : 'text-white'}`}>
        <span className="text-xl font-semibold">{w.nama}</span>
        <span className="rounded-full bg-black/10 px-3 py-1 text-xs font-semibold">{salin ? 'Disalin!' : w.hex}</span>
      </button>
      <div className="p-5">
        <dl className="mb-4 grid grid-cols-2 gap-2 text-xs">
          {[['RGB', w.rgb], ['CMYK', w.cmyk], ['HSB', w.hsb], ['HEX', w.hex]].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-cream px-3 py-2"><dt className="text-stone-500">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
        <p className="text-sm leading-relaxed text-stone-700">{w.teks}</p>
      </div>
    </Card>
  )
}

export default function WarnaTipografi() {
  return (
    <section className="border-y border-rose-100 bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal><SectionTitle>Warna dan Tipografi</SectionTitle></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {WARNA.map((w, i) => <Reveal key={w.nama} delay={i * 120}><KartuWarna w={w} /></Reveal>)}
        </div>
        <Reveal className="mt-5">
          <Card className="bg-cream">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-maroon">Tipografi resmi</p>
            <div className="grid gap-6 md:grid-cols-3">
              {TIPOGRAFI.map((t) => (
                <div key={t.nama}>
                  <p className={`text-2xl text-maroon ${t.kelas}`}>{t.nama}</p>
                  <p className={`mt-1 text-sm text-stone-700 ${t.kelas}`}>Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm<br />0123456789</p>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
