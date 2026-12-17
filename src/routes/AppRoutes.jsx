import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from '../components/layout/PublicLayout'
import LayoutSuper from '../components/layout/LayoutSuper'
import LayoutAspirasi from '../components/layout/LayoutAspirasi'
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
import BeritaAcara from '../pages/public/BeritaAcara'
import DetailBeritaAcara from '../pages/public/DetailBeritaAcara'
import KelolaBeritaAcara from '../pages/admin/KelolaBeritaAcara'
import KelolaFaq from '../pages/admin/KelolaFaq'

const halaman = (judul, deskripsi, el) => <HalamanAdmin judul={judul} deskripsi={deskripsi}>{el}</HalamanAdmin>

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/struktur" element={<Struktur />} />
        <Route path="/berita-acara" element={<BeritaAcara />} />
        <Route path="/berita-acara/:id" element={<DetailBeritaAcara />} />
        <Route path="/aspirasi" element={<Aspirasi />} />
        <Route path="/masuk" element={<Masuk />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* /admin langsung mengarahkan ke dashboard sesuai peran */}
      <Route path="/admin" element={<ProtectedRoute><AdminIndex /></ProtectedRoute>} />

      {/* Dashboard Super Admin: hanya untuk peran super (termasuk menu Aspirasi) */}
      <Route path="/admin/super" element={<ProtectedRoute allow={['super']}><LayoutSuper /></ProtectedRoute>}>
        <Route index element={<DashboardSuper />} />
        <Route path="aspirasi" element={<DashboardAspirasi />} />
        <Route path="konten" element={<Navigate to="slide" replace />} />
        <Route path="konten/slide" element={halaman('Slide Beranda', 'Foto yang berganti otomatis di bagian paling atas Beranda.', <EditorSlide />)} />
        <Route path="konten/profil" element={halaman('Tentang, Visi, dan Misi', 'Teks "Apa itu BEM", visi, dan daftar misi di Beranda.', <EditorProfil />)} />
        <Route path="konten/logo" element={halaman('Logo dan Kabinet', 'Gambar logo BEM dan kabinet, serta makna logo kabinet.', <EditorLogo />)} />
        <Route path="faq" element={halaman('Kelola FAQ', 'Pertanyaan dan jawaban chatbot Bara.', <KelolaFaq />)} />
        
        <Route
          path="konten/kepengurusan"
          element={<Navigate to="presiden" replace />}
        />
        <Route
          path="konten/kepengurusan/:grup"
          element={halaman(
            'Edit Kepengurusan',
            'Kelola profil, tugas, anggota, dan program kerja kelompok.',
            <EditorPengurus />
          )}
        />
        <Route path="berita-acara" element={halaman('Berita Acara', 'Kelola dokumentasi program kerja.', <KelolaBeritaAcara />)} />
        <Route path="konten/kontak" element={halaman('Kontak', 'Instagram, email, dan kontak lain di bagian bawah web.', <EditorKontak />)} />
        <Route path="akun" element={halaman('Daftar Admin', 'Tambah, ubah, atau hapus pengurus yang boleh masuk ke dashboard.', <PanelAkun />)} />
        <Route path="akun-saya" element={halaman('Akun Saya', undefined, <AkunSaya />)} />
      </Route>

      {/* Dashboard Aspirasi: khusus Admin Aspirasi */}
      <Route path="/admin/aspirasi" element={<ProtectedRoute allow={['aspirasi']}><LayoutAspirasi /></ProtectedRoute>}>
        <Route index element={<DashboardAspirasi />} />
        <Route path="akun-saya" element={halaman('Akun Saya', undefined, <AkunSaya />)} />
      </Route>
    </Routes>
  )
}
