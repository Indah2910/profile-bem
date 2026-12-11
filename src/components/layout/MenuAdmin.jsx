import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { ADMIN_MENU } from '../../data/peran'

const linkCls = ({ isActive }) =>
  `block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
    isActive ? 'bg-maroon text-white' : 'text-rose-100 hover:bg-maroon/70 hover:text-white'
  }`

const boleh = (m, role) => !m.roles || role === 'super' || m.roles.includes(role)

// Kelompok menu yang bisa dibuka dan ditutup. Otomatis terbuka saat salah satu halamannya aktif.
function Grup({ judul, anak }) {
  const { pathname } = useLocation()
  const aktif = anak.some((a) => pathname.startsWith(a.to))
  const [buka, setBuka] = useState(aktif)
  useEffect(() => { if (aktif) setBuka(true) }, [aktif])

  return (
    <div>
      <button onClick={() => setBuka(!buka)} aria-expanded={buka}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors duration-300 hover:bg-maroon/70 ${aktif ? 'text-white' : 'text-rose-100'}`}>
        {judul}
        <span aria-hidden className={`text-lg leading-none transition-transform duration-300 ${buka ? 'rotate-90' : ''}`}>›</span>
      </button>
      <div className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out ${buka ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-maroon pl-2">
            {anak.map((a) => <NavLink key={a.to} to={a.to} className={linkCls}>{a.label}</NavLink>)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function MenuAdmin({ role }) {
  const menu = ADMIN_MENU
    .filter((m) => boleh(m, role))
    .map((m) => (m.anak ? { ...m, anak: m.anak.filter((a) => boleh(a, role)) } : m))
    .filter((m) => !m.anak || m.anak.length > 0)
  const daun = menu.flatMap((m) => m.anak ?? [m])

  return (
    <>
      {/* Layar kecil: semua halaman berjajar mendatar */}
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:hidden">
        {daun.map((m) => <NavLink key={m.to} to={m.to} className={linkCls}>{m.label}</NavLink>)}
      </nav>
      {/* Layar lebar: kelompok bertingkat */}
      <nav className="hidden flex-1 flex-col gap-1 overflow-y-auto px-3 pb-3 lg:flex">
        {menu.map((m) => (m.anak
          ? <Grup key={m.label} judul={m.label} anak={m.anak} />
          : <NavLink key={m.to} to={m.to} className={linkCls}>{m.label}</NavLink>))}
      </nav>
    </>
  )
}
