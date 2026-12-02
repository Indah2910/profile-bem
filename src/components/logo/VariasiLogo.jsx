import { VARIASI } from '../../data/logo'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

export default function VariasiLogo() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal><SectionTitle>Variasi Logo</SectionTitle></Reveal>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {VARIASI.map((v, i) => (
          <Reveal key={v.judul} delay={i * 80} className={v.lebar ? 'col-span-2' : ''}>
            <figure className="group h-full overflow-hidden rounded-2xl bg-sand p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="grid h-44 place-items-center">
                <img src={v.gambar} alt={v.judul} className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="mt-3 text-center text-sm font-medium text-maroon">{v.judul}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
