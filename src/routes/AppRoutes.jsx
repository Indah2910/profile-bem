import { Routes, Route } from 'react-router-dom'
import PublicLayout from '../components/layout/PublicLayout'
import AdminLayout from '../components/layout/AdminLayout'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import Beranda from '../pages/public/Beranda'
import Struktur from '../pages/public/Struktur'
import Proposal from '../pages/public/Proposal'
import Transparansi from '../pages/public/Transparasi'
import Aspirasi from '../pages/public/Aspirasi'
import Masuk from '../pages/public/Masuk'
import NotFound from '../pages/public/NotFound'
import AdminIndex from '../pages/admin/AdminIndex'
import DashboardAspirasi from '../pages/admin/DashboardAspirasi'
import DashboardSuper from '../pages/admin/DashboardSuper'
import DashboardSegera from '../pages/admin/DashboardSegera'

const izin = (allow, el) => <ProtectedRoute allow={allow}>{el}</ProtectedRoute>

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/struktur" element={<Struktur />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/transparansi" element={<Transparansi />} />
        <Route path="/aspirasi" element={<Aspirasi />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminIndex />} />
        <Route path="/admin/super" element={izin(['super'], <DashboardSuper />)} />
        <Route path="/admin/aspirasi" element={izin(['aspirasi'], <DashboardAspirasi />)} />
        <Route path="/admin/keuangan" element={izin(['keuangan'], <DashboardSegera judul="Dashboard Keuangan" />)} />
        <Route path="/admin/sekretaris" element={izin(['sekretaris'], <DashboardSegera judul="Dashboard Sekretaris" />)} />
      </Route>
    </Routes>
  )
}
