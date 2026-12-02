import { KABINET } from '../../data/logo'
import { SITE } from '../../config/site'
import Logo from '../common/Logo'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

export default function LogoKabinet() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal><SectionTitle>Logo Kabinet</SectionTitle></Reveal>
      <Reveal>
        <Card className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="grid h-40 w-40 shrink-0 place-items-center rounded-2xl bg-cream"><Logo variant="kabinet" size={120} /></div>
          <div>
            <h3 className="text-xl text-maroon">{SITE.kabinet}</h3>
            <p className="text-sm text-stone-500">Periode {SITE.periode}</p>
            {KABINET.poin.length > 0 ? (
              <ul className="mt-3 space-y-1.5 text-stone-700">
                {KABINET.poin.map((p) => <li key={p} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{p}</li>)}
              </ul>
            ) : (
              <p className="mt-3 text-stone-500">Penjelasan makna logo kabinet belum ditambahkan. Isi di src/data/logo.js.</p>
            )}
          </div>
        </Card>
      </Reveal>
    </section>
  )
}
