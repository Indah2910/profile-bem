export const ROLE_LABEL = {
  super: 'Super Admin',
  aspirasi: 'Admin Aspirasi',
  keuangan: 'Admin Keuangan',
  sekretaris: 'Admin Sekretaris',
}

// Menu dashboard. Super Admin bisa membuka semuanya.
export const ADMIN_MENU = [
  { to: '/admin/super', label: 'Ringkasan dan Akun', roles: ['super'] },
  { to: '/admin/aspirasi', label: 'Aspirasi', roles: ['super', 'aspirasi'] },
  { to: '/admin/keuangan', label: 'Keuangan', roles: ['super', 'keuangan'] },
  { to: '/admin/sekretaris', label: 'Sekretaris', roles: ['super', 'sekretaris'] },
]

// Halaman awal setiap peran setelah login
export const BERANDA_ADMIN = {
  super: '/admin/super',
  aspirasi: '/admin/aspirasi',
  keuangan: '/admin/keuangan',
  sekretaris: '/admin/sekretaris',
}
