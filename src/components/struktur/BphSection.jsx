import { BPH } from '../../data/struktur'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import KartuPengurus from './KartuPengurus'

export default function BphSection() {
  return (
    <section>
      <Reveal><SectionTitle>Badan Pengurus Harian</SectionTitle></Reveal>
      <div className="grid gap-4 sm:grid-cols-3">
        {BPH.map((p, idx) => (
          <Reveal key={p.jabatan} delay={idx * 120}>
            <KartuPengurus {...p} size={84} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
