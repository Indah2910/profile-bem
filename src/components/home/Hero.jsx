import { SITE } from '../../config/site'
import Button from '../ui/Button'
import HeroSlider from './HeroSlider'

export default function Hero() {
  return (
    <HeroSlider>
      {(slide) => (
        <div className="max-w-2xl">
          <p className="mb-3 inline-block rounded-full border border-gold/60 bg-black/20 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold backdrop-blur">
            {SITE.kabinet} · {SITE.periode}
          </p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{SITE.nama}</h1>
          {/* key membuat keterangan foto memudar masuk setiap slide berganti */}
          <p key={slide.id} className="animate-page mt-3 text-lg text-rose-100">{slide.caption}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/aspirasi" variant="gold">Sampaikan Aspirasi</Button>
            <Button to="/struktur" variant="ghost">Lihat Struktur Kabinet</Button>
          </div>
        </div>
      )}
    </HeroSlider>
  )
}
