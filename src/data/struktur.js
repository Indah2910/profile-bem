// Data struktur kabinet (contoh). Nanti dipindah ke database Supabase.
// Foto: import gambar (mis. import foto from '../assets/anggota/rizky.jpg') lalu isi `foto`.
// Status proker: 'Selesai' | 'Berjalan' | 'Perencanaan'

// Tiga jabatan inti. Masing-masing punya tugas dan program kerja sendiri.
export const PIMPINAN = {
  presiden: {
    jabatan: 'Presiden Mahasiswa',
    nama: 'Aditya Nugraha',
    foto: null,
    ringkas: 'Memimpin BEM dan menjadi wajah organisasi dalam menyuarakan aspirasi mahasiswa.',
    jobdesk: [
      'Memimpin dan mengoordinasikan seluruh kementerian',
      'Menandatangani proposal dan dokumen resmi BEM',
      'Mewakili BEM dalam forum internal dan eksternal kampus',
      'Menetapkan arah kebijakan dan program kerja kabinet',
    ],
    proker: [
      { judul: 'Rapat Kerja Kabinet', status: 'Selesai' },
      { judul: 'Dialog Presiden Mahasiswa dengan Mahasiswa', status: 'Berjalan' },
      { judul: 'Evaluasi Kabinet Semester', status: 'Perencanaan' },
    ],
  },
  sekretaris: {
    jabatan: 'Sekretaris',
    nama: 'Nabila Rahma',
    foto: null,
    ringkas: 'Menjaga administrasi BEM dan memeriksa proposal serta LPJ setiap unit.',
    jobdesk: [
      'Mengelola surat-menyurat, notulensi, dan absensi rapat',
      'Memeriksa dan mengoreksi proposal serta LPJ unit',
      'Mengarsipkan dokumen resmi BEM',
      'Memantau kelengkapan administrasi kegiatan',
    ],
    proker: [
      { judul: 'Digitalisasi Arsip BEM', status: 'Berjalan' },
      { judul: 'Sosialisasi Penyusunan Proposal dan LPJ', status: 'Selesai' },
    ],
  },
  bendahara: {
    jabatan: 'Bendahara',
    nama: 'Farhan Hidayat',
    foto: null,
    ringkas: 'Mengelola keuangan BEM secara terbuka dan mencairkan dana kegiatan unit.',
    jobdesk: [
      'Mengelola keuangan BEM secara transparan',
      'Mencairkan dana kegiatan unit setelah disetujui institusi',
      'Memantau batas LPJ unit (maksimal 2 minggu setelah dana cair)',
      'Menyusun laporan keuangan berkala',
    ],
    proker: [
      { judul: 'Laporan Keuangan Terbuka', status: 'Berjalan' },
      { judul: 'Pelatihan Penyusunan RAB', status: 'Selesai' },
    ],
  },
}

export const KEMENTERIAN = [
  {
    slug: 'dalam-negeri',
    label: 'Dalam Negeri',
    nama: 'Kementerian Dalam Negeri',
    deskripsi: 'Mengurus kehidupan internal organisasi: pembinaan, kaderisasi, dan kekompakan pengurus.',
    menteri: { nama: 'Rizky Pratama', foto: null },
    anggota: [{ nama: 'Salsa Nuraini', foto: null }, { nama: 'Dimas Aditya', foto: null }],
    jobdesk: ['Pembinaan dan kaderisasi pengurus', 'Evaluasi kinerja antar kementerian', 'Menjaga kekompakan internal'],
    proker: [
      { judul: 'Upgrading Pengurus', status: 'Selesai' },
      { judul: 'Malam Keakraban', status: 'Selesai' },
      { judul: 'Evaluasi Triwulan', status: 'Berjalan' },
    ],
  },
  {
    slug: 'luar-negeri',
    label: 'Luar Negeri',
    nama: 'Kementerian Luar Negeri',
    deskripsi: 'Menjalin hubungan dan kerja sama dengan BEM, organisasi, dan pihak eksternal.',
    menteri: { nama: 'Alya Safitri', foto: null },
    anggota: [{ nama: 'Bagas Wicaksono', foto: null }, { nama: 'Citra Lestari', foto: null }],
    jobdesk: ['Menjalin relasi dengan BEM dan organisasi luar', 'Mewakili BEM pada forum eksternal', 'Membangun kolaborasi kegiatan'],
    proker: [
      { judul: 'Studi Banding BEM', status: 'Selesai' },
      { judul: 'Forum Silaturahmi BEM', status: 'Perencanaan' },
    ],
  },
  {
    slug: 'sosial',
    label: 'Sosial',
    nama: 'Kementerian Sosial',
    deskripsi: 'Menggerakkan kepedulian sosial dan pengabdian kepada masyarakat.',
    menteri: { nama: 'Eko Prasetyo', foto: null },
    anggota: [{ nama: 'Fitri Handayani', foto: null }, { nama: 'Gilang Ramadhan', foto: null }],
    jobdesk: ['Mengelola kegiatan pengabdian masyarakat', 'Penggalangan dana sosial', 'Advokasi kesejahteraan mahasiswa'],
    proker: [
      { judul: 'Bakti Sosial Desa Binaan', status: 'Selesai' },
      { judul: 'Donasi Peduli Bencana', status: 'Selesai' },
      { judul: 'Kampus Berbagi', status: 'Berjalan' },
    ],
  },
  {
    slug: 'digital-komunikasi',
    label: 'Digital dan Komunikasi',
    nama: 'Kementerian Digital dan Komunikasi',
    deskripsi: 'Mengelola website, media sosial, publikasi, dan dokumentasi kegiatan BEM.',
    menteri: { nama: 'Hana Permata', foto: null },
    anggota: [{ nama: 'Irfan Maulana', foto: null }, { nama: 'Jihan Kamila', foto: null }],
    jobdesk: ['Mengelola website dan media sosial BEM', 'Dokumentasi dan publikasi kegiatan', 'Menyebarkan informasi resmi kampus'],
    proker: [
      { judul: 'Peluncuran Website BEM', status: 'Berjalan' },
      { judul: 'Pelatihan Desain Grafis', status: 'Selesai' },
    ],
  },
  {
    slug: 'minat-bakat',
    label: 'Minat dan Bakat',
    nama: 'Kementerian Minat dan Bakat',
    deskripsi: 'Menjadi wadah pengembangan minat, bakat, dan prestasi mahasiswa.',
    menteri: { nama: 'Kevin Saputra', foto: null },
    anggota: [{ nama: 'Laras Anindya', foto: null }, { nama: 'Muhammad Rafi', foto: null }],
    jobdesk: ['Wadah pengembangan minat dan bakat', 'Koordinasi dengan UKM', 'Menyelenggarakan lomba antar mahasiswa'],
    proker: [
      { judul: 'Pekan Seni Mahasiswa', status: 'Perencanaan' },
      { judul: 'Turnamen Olahraga', status: 'Selesai' },
    ],
  },
]
