export const ROLE_LABEL = {
  super: 'Super Admin',
  aspirasi: 'Admin Aspirasi',
}

// Keterangan akses tiap peran (tampil di form tambah dan ubah admin).
export const ROLE_KETERANGAN = {
  super: 'Mengelola seluruh isi situs, aspirasi mahasiswa, dan akun admin.',
  aspirasi: 'Hanya bisa membuka Dashboard Aspirasi: membaca, menanggapi, dan mengelola aspirasi.',
}

// Menu Dashboard Super Admin. Item dengan `anak` menjadi kelompok yang bisa dibuka.
// akhir: true = hanya aktif di alamat persis itu (bukan di halaman turunannya).
export const MENU_SUPER = [
  { to: '/admin/super', label: 'Ringkasan', akhir: true },
  { to: '/admin/super/aspirasi', label: 'Aspirasi' },
  {
    label: 'Kelola Konten',
    anak: [
      { to: '/admin/super/konten/slide', label: 'Slide Beranda' },
      { to: '/admin/super/konten/profil', label: 'Tentang, Visi, Misi' },
      { to: '/admin/super/konten/logo', label: 'Logo dan Kabinet' },
      { to: '/admin/super/konten/kepengurusan', label: 'Kepengurusan' },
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

// Menu Dashboard Aspirasi: dashboard khusus Admin Aspirasi (Super Admin mengelola aspirasi lewat menunya sendiri).
export const MENU_ASPIRASI = [
  { to: '/admin/aspirasi', label: 'Aspirasi', akhir: true },
  { to: '/admin/aspirasi/akun-saya', label: 'Akun Saya' },
]

// Halaman awal setiap peran setelah login
export const BERANDA_ADMIN = {
  super: '/admin/super',
  aspirasi: '/admin/aspirasi',
}
