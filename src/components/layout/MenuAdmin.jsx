
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const linkCls = ({ isActive }) =>
  `block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
    isActive
      ? 'bg-maroon text-white shadow-sm'
      : 'text-rose-100 hover:bg-maroon/70 hover:text-white'
  }`

function Grup({ judul, anak, level = 0 }) {
  const { pathname } = useLocation()

  const punyaAktif = (items) =>
    items.some((item) =>
      item.anak
        ? punyaAktif(item.anak)
        : pathname === item.to || pathname.startsWith(`${item.to}/`)
    )

  const aktif = punyaAktif(anak)
  const [buka, setBuka] = useState(aktif)

  useEffect(() => {
    if (aktif) setBuka(true)
  }, [aktif])

  return (
    <div>
      <button
        type="button"
        onClick={() => setBuka((v) => !v)}
        aria-expanded={buka}
        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors ${
          aktif
            ? 'text-white'
            : 'text-rose-100 hover:bg-maroon/70 hover:text-white'
        }`}
      >
        <span>{judul}</span>
        <span
          aria-hidden
          className={`text-lg leading-none transition-transform duration-200 ${
            buka ? 'rotate-90' : ''
          }`}
        >
          ›
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,visibility] duration-300 ${
          buka ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`mt-1 flex flex-col gap-1 border-l border-maroon ${
              level === 0 ? 'ml-3 pl-2' : 'ml-3 pl-2'
            }`}
          >
            {anak.map((item) =>
              item.anak ? (
                <Grup
                  key={item.label}
                  judul={item.label}
                  anak={item.anak}
                  level={level + 1}
                />
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.akhir}
                  className={linkCls}
                >
                  {item.label}
                </NavLink>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function semuaLink(menu) {
  return menu.flatMap((item) =>
    item.anak ? semuaLink(item.anak) : [item]
  )
}

export default function MenuAdmin({ menu }) {
  const daun = semuaLink(menu)

  return (
    <>
      {/* Tampilan mobile */}
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:hidden">
        {daun.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.akhir}
            className={linkCls}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Tampilan desktop */}
      <nav className="hidden flex-1 flex-col gap-1 overflow-y-auto px-3 pb-3 lg:flex">
        {menu.map((item) =>
          item.anak ? (
            <Grup
              key={item.label}
              judul={item.label}
              anak={item.anak}
            />
          ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.akhir}
              className={linkCls}
            >
              {item.label}
            </NavLink>
          )
        )}
      </nav>
    </>
  )
}
