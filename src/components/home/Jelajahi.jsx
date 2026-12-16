import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'

const ITEMS = [
  { to: '/struktur', judul: 'Struktur dan Proker', teks: 'Kenali pengurus, jobdesk, dan program kerja setiap kementerian.' },
  { to: '/berita-acara', judul: 'Berita Acara', teks: 'Lihat arsip dokumentasi pelaksanaan kegiatan Organisasi Mahasiswa.' },
]

export default function Jelajahi() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-4">
      <Reveal><SectionTitle>Jelajahi</SectionTitle></Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        {ITEMS.map((it, idx) => (
          <Reveal key={it.to} delay={idx * 150}>
            <Link to={it.to} className="group block h-full">
              <Card hover className="h-full">
                <h3 className="text-xl text-maroon">{it.judul}</h3>
                <p className="mt-1 text-stone-600">{it.teks}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-maroon">
                  Buka <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-maroon-dark to-maroon p-8 text-white shadow-lg">
          <div>
            <h3 className="text-2xl">Suaramu menentukan arah BEM</h3>
            <p className="mt-1 text-rose-100">Punya ide atau masukan untuk kampus? Sampaikan sekarang.</p>
          </div>
          <Button to="/aspirasi" variant="gold">Sampaikan Aspirasi</Button>
        </div>
      </Reveal>
    </section>
  )
}
