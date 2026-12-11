import useProfil from '../../hooks/useProfil'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

export default function VisiMisi() {
  const { visi: VISI, misi: MISI } = useProfil()
  return (
    <section className="border-y border-rose-100 bg-white py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal><SectionTitle>Visi dan Misi</SectionTitle></Reveal>
        <div className="grid gap-5 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="h-full rounded-2xl bg-gradient-to-br from-maroon-dark to-maroon p-7 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">Visi</p>
              <p className="mt-3 font-serif text-xl leading-relaxed">{VISI}</p>
            </div>
          </Reveal>
          <Reveal delay={150} className="md:col-span-3">
            <Card className="h-full">
              <p className="text-xs font-semibold uppercase tracking-widest text-maroon">Misi</p>
              <ol className="mt-4 space-y-3">
                {MISI.map((m, i) => (
                  <li key={m} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-maroon text-sm font-semibold text-white">{i + 1}</span>
                    <span className="pt-0.5 text-stone-700">{m}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
