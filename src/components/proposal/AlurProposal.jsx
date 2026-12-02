import { BATAS_LPJ_HARI } from '../../data/proposal'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import Stepper from './Stepper'

const ALUR_LPJ = ['Dana cair', `Unit upload LPJ (maks. ${BATAS_LPJ_HARI} hari)`, 'Dikoreksi Sekretaris', 'LPJ selesai']

export default function AlurProposal() {
  return (
    <section>
      <Reveal><SectionTitle>Alur Pengajuan Proposal</SectionTitle></Reveal>
      <Reveal>
        <Card><Stepper /></Card>
      </Reveal>
      <Reveal className="mt-5">
        <div className="rounded-2xl bg-gradient-to-r from-maroon-dark to-maroon p-6 text-white">
          <h3 className="text-lg">Setelah dana cair: kewajiban LPJ</h3>
          <p className="mt-1 text-sm text-rose-100">
            Setiap unit wajib mengunggah LPJ paling lambat {BATAS_LPJ_HARI} hari (2 minggu) setelah dana cair.
          </p>
          <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            {ALUR_LPJ.map((a, i) => (
              <li key={a} className="flex items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1">{a}</span>
                {i < ALUR_LPJ.length - 1 && <span aria-hidden className="text-gold">→</span>}
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
