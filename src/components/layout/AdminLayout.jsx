import { Link, Outlet } from 'react-router-dom'
import { SITE } from '../../config/site'
import { useAuth } from '../../context/AuthContext'
import { ROLE_LABEL } from '../../data/peran'
import Logo from '../common/Logo'
import MenuAdmin from './MenuAdmin'

// Kerangka umum dashboard. Isi menunya ditentukan oleh LayoutSuper atau LayoutAspirasi.
export default function AdminLayout({ judul, menu }) {
  const { role, nama, session, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-cream lg:flex">
      <aside className="flex flex-col bg-maroon-dark text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <Link to="/" className="flex items-center gap-3 p-4">
          <Logo variant="bem" size={40} />
          <span className="leading-tight">
            <span className="block font-semibold">Dashboard {judul}</span>
            <span className="block text-xs text-gold">{SITE.singkat}</span>
          </span>
        </Link>

        <MenuAdmin menu={menu} />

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
