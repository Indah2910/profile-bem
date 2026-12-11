import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from '../components/layout/PublicLayout'
import AdminLayout from '../components/layout/AdminLayout'
import ProtectedRoute from '../components/auth/ProtectedRoute'
import HalamanAdmin from '../components/admin/HalamanAdmin'
import PanelAkun from '../components/admin/PanelAkun'
import EditorKontak from '../components/konten/EditorKontak'
import EditorLogo from '../components/konten/EditorLogo'
import EditorPengurus from '../components/konten/EditorPengurus'
import EditorProfil from '../components/konten/EditorProfil'
import EditorSlide from '../components/konten/EditorSlide'
import Beranda from '../pages/public/Beranda'
import Struktur from '../pages/public/Struktur'
import Aspirasi from '../pages/public/Aspirasi'
import Masuk from '../pages/public/Masuk'
import NotFound from '../pages/public/NotFound'
import AdminIndex from '../pages/admin/AdminIndex'
import AkunSaya from '../pages/admin/AkunSaya'
import DashboardAspirasi from '../pages/admin/DashboardAspirasi'
import DashboardSuper from '../pages/admin/DashboardSuper'

const izin = (allow, el) => <ProtectedRoute allow={allow}>{el}</ProtectedRoute>
// Halaman khusus Super Admin dengan judul dan keterangan di atasnya.
const khusus = (judul, deskripsi, el) => izin(['super'], <HalamanAdmin judul={judul} deskripsi={deskripsi}>{el}</HalamanAdmin>)

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/struktur" element={<Struktur />} />
        <Route path="/aspirasi" element={<Aspirasi />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminIndex />} />
        <Route path="/admin/super" element={izin(['super'], <DashboardSuper />)} />
        <Route path="/admin/aspirasi" element={izin(['aspirasi'], <DashboardAspirasi />)} />

        <Route path="/admin/konten" element={<Navigate to="/admin/konten/slide" replace />} />
        <Route path="/admin/konten/slide" element={khusus('Slide Beranda', 'Foto yang berganti otomatis di bagian paling atas Beranda.', <EditorSlide />)} />
        <Route path="/admin/konten/profil" element={khusus('Tentang, Visi, dan Misi', 'Teks "Apa itu BEM", visi, dan daftar misi di Beranda.', <EditorProfil />)} />
        <Route path="/admin/konten/logo" element={khusus('Logo dan Kabinet', 'Gambar logo BEM dan kabinet, serta makna logo kabinet.', <EditorLogo />)} />
        <Route path="/admin/konten/kepengurusan" element={khusus('Kepengurusan', 'Profil, tugas, anggota, dan program kerja setiap kelompok.', <EditorPengurus />)} />
        <Route path="/admin/konten/kontak" element={khusus('Kontak', 'Instagram, email, dan kontak lain di bagian bawah web.', <EditorKontak />)} />

        <Route path="/admin/akun" element={khusus('Daftar Admin', 'Tambah, ubah, atau hapus pengurus yang boleh masuk ke dashboard.', <PanelAkun />)} />
        <Route path="/admin/akun-saya" element={izin(['aspirasi'], <HalamanAdmin judul="Akun Saya"><AkunSaya /></HalamanAdmin>)} />
      </Route>
    </Routes>
  )
}
