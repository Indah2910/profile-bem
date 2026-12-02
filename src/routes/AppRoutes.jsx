import { Routes, Route } from 'react-router-dom'
import PublicLayout from '../components/layout/PublicLayout'
import Beranda from '../pages/public/Beranda'
import Struktur from '../pages/public/Struktur'
import Proposal from '../pages/public/Proposal'
import Transparansi from '../pages/public/Transparansi'
import Segera from '../pages/public/Segera'
import NotFound from '../pages/public/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/struktur" element={<Struktur />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/transparansi" element={<Transparansi />} />
        {/* Diganti dengan halaman asli di tahap berikutnya */}
        <Route path="/aspirasi" element={<Segera judul="Aspirasi" />} />
        <Route path="/masuk" element={<Segera judul="Masuk Admin" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
