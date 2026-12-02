import { INTRO, KATA_KUNCI } from '../../data/logo'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import AnatomiLogo from '../logo/AnatomiLogo'
import VariasiLogo from '../logo/VariasiLogo'
import WarnaTipografi from '../logo/WarnaTipografi'
import LogoKabinet from '../logo/LogoKabinet'

export default function MaknaLogo() {
  return (
    <>
      <section className="bg-maroon py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal><SectionTitle terang>Lambang dan Makna Logo</SectionTitle></Reveal>
          <Reveal>
            <div className="mb-10 rounded-3xl bg-maroon-dark p-6 sm:p-8">
              <div className="mb-4 flex flex-wrap gap-2">
                {KATA_KUNCI.map((k) => <span key={k} className="rounded-full border border-sand/40 px-3 py-1 text-xs font-semibold text-sand">{k}</span>)}
              </div>
              <p className="text-lg leading-relaxed text-rose-100">{INTRO}</p>
            </div>
          </Reveal>
          <AnatomiLogo />
        </div>
      </section>
      <VariasiLogo />
      <WarnaTipografi />
      <LogoKabinet />
    </>
  )
}
