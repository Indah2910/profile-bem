import { PIMPINAN } from '../../data/struktur'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import DivisiJabatan from './DivisiJabatan'
import KartuJabatan from './KartuJabatan'

export default function PimpinanSection() {
  return (
    <section className="space-y-14">
      <div>
        <Reveal><SectionTitle>Presiden Mahasiswa</SectionTitle></Reveal>
        <Reveal><KartuJabatan data={PIMPINAN.presiden} /></Reveal>
      </div>

      <div>
        <Reveal><SectionTitle>Wakil Presiden Mahasiswa</SectionTitle></Reveal>
        <Reveal><KartuJabatan data={PIMPINAN.wakil} balik /></Reveal>
      </div>

      <div>
        <Reveal><SectionTitle>Sekretaris</SectionTitle></Reveal>
        <DivisiJabatan data={PIMPINAN.sekretaris} aksi={{ label: 'Pantau Proposal dan LPJ', to: '/proposal' }} />
      </div>

      <div>
        <Reveal><SectionTitle>Bendahara</SectionTitle></Reveal>
        <DivisiJabatan data={PIMPINAN.bendahara} aksi={{ label: 'Lihat Transparansi Dana', to: '/transparansi' }} />
      </div>
    </section>
  )
}
