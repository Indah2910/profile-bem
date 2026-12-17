
import { KEMENTERIAN } from './struktur'

export const ROLE_LABEL = {
  super: 'Super Admin',
  aspirasi: 'Admin Aspirasi',
}

export const ROLE_KETERANGAN = {
  super: 'Mengelola seluruh isi situs, aspirasi mahasiswa, dan akun admin.',
  aspirasi: 'Hanya bisa membuka Dashboard Aspirasi: membaca, menanggapi, dan mengelola aspirasi.',
}

const MENU_KEPENGURUSAN = [
  { to: 'presiden', label: 'Presiden' },
  { to: 'wakil', label: 'Wakil Presiden' },
  { to: 'sekretaris', label: 'Sekretaris' },
  { to: 'bendahara', label: 'Bendahara' },
  ...KEMENTERIAN.map((k) => ({
    to: k.slug,
    label: k.label,
  })),
]

export const MENU_SUPER = [
  { to: '/admin/super', label: 'Ringkasan', akhir: true },
  { to: '/admin/super/aspirasi', label: 'Aspirasi' },
  { to: '/admin/super/berita-acara', label: 'Berita Acara' },
  { to: '/admin/super/faq', label: 'Kelola FAQ' },
  {
    label: 'Kelola Konten',
    anak: [
      { to: '/admin/super/konten/slide', label: 'Slide Beranda' },
      { to: '/admin/super/konten/profil', label: 'Tentang, Visi, Misi' },
      { to: '/admin/super/konten/logo', label: 'Logo dan Kabinet' },
      {
        label: 'Kepengurusan',
        anak: MENU_KEPENGURUSAN.map((item) => ({
          to: `/admin/super/konten/kepengurusan/${item.to}`,
          label: item.label,
        })),
      },
      { to: '/admin/super/konten/kontak', label: 'Kontak' },
    ],
  },

  {
    label: 'Kelola Akun',
    anak: [
      { to: '/admin/super/akun', label: 'Daftar Admin' },
      { to: '/admin/super/akun-saya', label: 'Akun Saya' },
    ],
  },
]

export const MENU_ASPIRASI = [
  { to: '/admin/aspirasi', label: 'Aspirasi', akhir: true },
  { to: '/admin/aspirasi/akun-saya', label: 'Akun Saya' },
]

export const BERANDA_ADMIN = {
  super: '/admin/super',
  aspirasi: '/admin/aspirasi',
}
