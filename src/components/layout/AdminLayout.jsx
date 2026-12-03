import { Link, NavLink, Outlet } from 'react-router-dom'
import { SITE } from '../../config/site'
import { useAuth } from '../../context/AuthContext'
import { ADMIN_MENU, ROLE_LABEL } from '../../data/peran'
import Logo from '../common/Logo'

const linkCls = ({ isActive }) =>
  `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
    isActive ? 'bg-maroon text-white' : 'text-rose-100 hover:bg-maroon/70 hover:text-white'
  }`

export default function AdminLayout() {
  const { role, nama, session, signOut } = useAuth()
  const menu = ADMIN_MENU.filter((m) => role === 'super' || m.roles.includes(role))

  return (
    <div className="min-h-screen bg-cream lg:flex">
      <aside className="flex flex-col bg-maroon-dark text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <Link to="/" className="flex items-center gap-3 p-4">
          <Logo variant="bem" size={40} />
          <span className="leading-tight">
            <span className="block font-semibold">Dashboard</span>
            <span className="block text-xs text-gold">{SITE.singkat}</span>
          </span>
        </Link>

        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:overflow-visible">
          {menu.map((m) => <NavLink key={m.to} to={m.to} className={linkCls}>{m.label}</NavLink>)}
        </nav>

        <div className="flex items-center justify-between gap-3 border-t border-maroon p-4 text-sm">
          <div className="min-w-0">
            <p className="truncate font-medium">{nama ?? session?.user.email}</p>
            <p className="text-xs text-gold">{ROLE_LABEL[role]}</p>
          </div>
          <button onClick={signOut} className="shrink-0 rounded-lg border border-white/30 px-3 py-1.5 text-xs transition-colors hover:bg-white/10">Keluar</button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8"><div className="mx-auto max-w-6xl"><Outlet /></div></main>
    </div>
  )
}
