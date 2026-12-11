import useKabinet from '../../hooks/useKabinet'
import { SITE } from '../../config/site'
import Logo from '../common/Logo'
import Reveal from '../ui/Reveal'

export default function LogoKabinet() {
  const KABINET = useKabinet()
  return (
    <section className="px-4 py-16">
      <Reveal>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-maroon-dark via-maroon to-maroon-dark text-white shadow-xl">
          <div className="grid lg:grid-cols-5">
            {/* Panggung logo: cahaya lembut dan cincin putus-putus yang berputar pelan */}
            <div className="relative grid place-items-center overflow-hidden p-10 lg:col-span-2">
              <span className="absolute h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
              <span className="absolute h-64 w-64 animate-[spin_40s_linear_infinite] rounded-full border-2 border-dashed border-sand/40 motion-reduce:animate-none" />
              <div className="relative grid h-52 w-52 place-items-center rounded-full bg-sand shadow-2xl">
                <Logo variant="kabinet" size={150} />
              </div>
            </div>

            <div className="p-8 lg:col-span-3 lg:p-10">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold">Logo Kabinet</p>
                {KABINET.draf && <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-sand">Teks draf</span>}
              </div>
              <h3 className="mt-2 text-3xl">{SITE.kabinet}</h3>
              <p className="text-sm text-rose-100">Periode {SITE.periode}</p>
              <p className="mt-4 border-l-4 border-gold pl-4 text-xl font-medium italic text-sand">“{KABINET.tagline}”</p>
              <p className="mt-4 leading-relaxed text-rose-100">{KABINET.deskripsi}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {KABINET.unsur.map((u, i) => (
                  <div key={u.judul} className="rounded-2xl bg-white/10 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white/15">
                    <p className="text-3xl font-bold text-gold/80">0{i + 1}</p>
                    <h4 className="mt-1 font-semibold">{u.judul}</h4>
                    <p className="mt-1 text-sm text-rose-100">{u.teks}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
