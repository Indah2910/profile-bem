
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_LINKS, SITE } from '../../config/site'
import Logo from '../common/Logo'

const linkCls = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
    isActive
      ? 'bg-maroon text-white'
      : 'text-rose-100 hover:bg-maroon/70 hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 bg-maroon-dark/95 text-white shadow-lg backdrop-blur">
      {/* Navbar utama */}
      <div className="flex items-center gap-3 px-4 py-2.5 lg:px-8">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="mr-auto flex items-center gap-3"
        >
          <Logo variant="bem" size={52} />
          <Logo variant="kabinet" size={52} />

          <span className="hidden leading-tight sm:block">
            <span className="block font-serif text-xl font-bold">
              {SITE.singkat}
            </span>
            <span className="block text-[11px] uppercase tracking-widest text-gold">
              Universitas Harkat Negeri
            </span>
          </span>
        </Link>

        {/* Menu desktop tanpa tombol Admin */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={linkCls}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Tombol menu mobile */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          className="rounded-lg border border-maroon px-3 py-1.5 text-lg leading-none transition-colors hover:bg-maroon lg:hidden"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Menu mobile tanpa tombol Admin */}
      <div
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out lg:hidden ${
          open
            ? 'visible grid-rows-[1fr]'
            : 'invisible grid-rows-[0fr]'
        }`}
      >
        <nav
          className="overflow-hidden"
          onClick={() => setOpen(false)}
        >
          <div className="flex flex-col gap-1 border-t border-maroon px-4 pb-4 pt-2">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                className={linkCls}
                tabIndex={open ? 0 : -1}
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
