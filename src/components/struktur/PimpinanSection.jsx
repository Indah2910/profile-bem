import { PIMPINAN } from '../../data/struktur'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import KartuJabatan from './KartuJabatan'

export default function PimpinanSection() {
  return (
    <section>
      <Reveal><SectionTitle>Presiden Mahasiswa</SectionTitle></Reveal>
      <Reveal><KartuJabatan data={PIMPINAN.presiden} utama /></Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <Reveal><SectionTitle>Sekretaris</SectionTitle></Reveal>
          <Reveal delay={100}>
            <KartuJabatan data={PIMPINAN.sekretaris} aksi={{ label: 'Pantau Proposal dan LPJ', to: '/proposal' }} />
          </Reveal>
        </div>
        <div>
          <Reveal><SectionTitle>Bendahara</SectionTitle></Reveal>
          <Reveal delay={200}>
            <KartuJabatan data={PIMPINAN.bendahara} aksi={{ label: 'Lihat Transparansi Dana', to: '/transparansi' }} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
