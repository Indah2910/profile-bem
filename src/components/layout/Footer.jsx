import { NAV_LINKS, SITE } from '../../config/site'
import useKontak from '../../hooks/useKontak'
import { Link } from 'react-router-dom'

export default function Footer() {
  const KONTAK = useKontak()
  return (
    <footer className="mt-16 bg-maroon-dark text-sm text-rose-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <h3 className="mb-2 text-lg text-white">{SITE.nama}</h3>
          <p>{SITE.alamat}</p>
        </div>
        <div>
          <h3 className="mb-2 text-lg text-white">Menu</h3>
          {NAV_LINKS.map((l) => <Link key={l.to} to={l.to} className="block py-0.5 hover:text-gold">{l.label}</Link>)}
        </div>
        <div>
          <h3 className="mb-2 text-lg text-white">Hubungi Kami</h3>
          {KONTAK.map((k) => (
            <a key={k.label} href={k.href} target="_blank" rel="noreferrer" className="block py-0.5 hover:text-gold">
              {k.label}: {k.teks}
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-maroon py-4 text-center text-xs text-rose-200">
        © {new Date().getFullYear()} {SITE.nama}. {SITE.kabinet} {SITE.periode}.
      </p>
    </footer>
  )
}
