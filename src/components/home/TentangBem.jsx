import useProfil from '../../hooks/useProfil'
import useSlides from '../../hooks/useSlides'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'


export default function TentangBem() {
  const { tentang: TENTANG } = useProfil()
  // Foto terakhir dari slide. Kalau belum ada foto, tampil kotak maroon.
  const { slides } = useSlides()
  const foto = slides.filter((x) => x.src).at(-1)?.src

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-20">
      <Reveal><SectionTitle>Apa itu BEM?</SectionTitle></Reveal>
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border-2 border-gold" />
            {foto ? (
              <img src={foto} alt="Anggota BEM" className="relative aspect-video w-full rounded-2xl object-cover shadow-lg" />
            ) : (
              <div className="relative grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-maroon to-maroon-dark p-4 text-center font-semibold text-white shadow-lg">
                Foto BEM (taruh foto di src/assets/hero)
              </div>
            )}
          </div>
        </Reveal>
        <Reveal delay={150}>
          <p className="text-lg leading-relaxed text-stone-700">{TENTANG}</p>
        </Reveal>
      </div>
    </section>
  )
}
