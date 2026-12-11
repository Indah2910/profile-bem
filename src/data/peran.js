export const ROLE_LABEL = {
  super: 'Super Admin',
  aspirasi: 'Admin Aspirasi',
}

// Menu dashboard. Item dengan `anak` menjadi kelompok yang bisa dibuka (sub-opsi).
// roles: peran yang boleh melihat (Super Admin selalu boleh). Tanpa roles = semua peran.
export const ADMIN_MENU = [
  { to: '/admin/super', label: 'Ringkasan', roles: ['super'] },
  { to: '/admin/aspirasi', label: 'Aspirasi', roles: ['super', 'aspirasi'] },
  {
    label: 'Kelola Konten',
    roles: ['super'],
    anak: [
      { to: '/admin/konten/slide', label: 'Slide Beranda' },
      { to: '/admin/konten/profil', label: 'Tentang, Visi, Misi' },
      { to: '/admin/konten/logo', label: 'Logo dan Kabinet' },
      { to: '/admin/konten/kepengurusan', label: 'Kepengurusan' },
      { to: '/admin/konten/kontak', label: 'Kontak' },
    ],
  },
  {
    label: 'Kelola Akun',
    anak: [
      { to: '/admin/akun', label: 'Daftar Admin', roles: ['super'] },
      { to: '/admin/akun-saya', label: 'Akun Saya' },
    ],
  },
]

// Halaman awal setiap peran setelah login
export const BERANDA_ADMIN = {
  super: '/admin/super',
  aspirasi: '/admin/aspirasi',
}
