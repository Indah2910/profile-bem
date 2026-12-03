// Data struktur kabinet (contoh). Nanti dipindah ke database Supabase.
// Foto: import gambar (mis. import foto from '../assets/anggota/rizky.jpg') lalu isi `foto`.
// Status proker: 'Selesai' | 'Berjalan' | 'Perencanaan'

// Jabatan inti. Masing-masing punya tugas dan program kerja sendiri.
// `anggota` (opsional) = staf yang membantu jabatan tersebut.
export const PIMPINAN = {
  presiden: {
    jabatan: 'Presiden Mahasiswa',
    nama: 'Zacky Febrian Permana',
    foto: null,
    ringkas: 'Memimpin BEM dan menjadi wajah organisasi dalam menyuarakan aspirasi mahasiswa.',
    jobdesk: [
      'Memimpin dan mengoordinasikan seluruh kementerian',
      'Menandatangani proposal dan dokumen resmi BEM',
      'Mewakili BEM dalam forum internal dan eksternal kampus',
      'Menetapkan arah kebijakan dan program kerja kabinet',
    ],
  },
  wakil: {
    jabatan: 'Wakil Presiden Mahasiswa',
    nama: 'Raffi Ahmad Muzakki',
    foto: null,
    ringkas: 'Mendampingi Presiden Mahasiswa dan memastikan seluruh kementerian bergerak selaras.',
    jobdesk: [
      'Mendampingi dan mewakili Presiden Mahasiswa bila berhalangan',
      'Mengoordinasikan dan memantau kinerja kementerian',
      'Menjembatani komunikasi antar kementerian dan pimpinan',
      'Memimpin evaluasi program kerja kabinet',
    ],
  },
  sekretaris: {
    jabatan: 'Sekretaris',
    nama: 'Indah Fitriyani',
    foto: null,
    ringkas: 'Menjaga administrasi BEM dan memeriksa proposal serta LPJ setiap unit.',
    jobdesk: [
      'Mengelola surat-menyurat, notulensi, dan absensi rapat',
      'Memeriksa dan mengoreksi proposal serta LPJ unit',
      'Mengarsipkan dokumen resmi BEM',
      'Memantau kelengkapan administrasi kegiatan',
    ],
    proker: [
      { judul: 'Lokakarya', status: 'Selesai' },
      { judul: 'Inventaris', status: 'Selesai' },
    ],
    anggota: [
      { nama: 'Putri Azzahra', jabatan: 'Sekretaris II', foto: null },
      { nama: 'Siti AMaliah', jabatan: 'Sekretaris III', foto: null },
    ],
  },
  bendahara: {
    jabatan: 'Bendahara',
    nama: 'Nabila Salwa Aulia',
    foto: null,
    ringkas: 'Mengelola keuangan BEM secara terbuka dan mencairkan dana kegiatan unit.',
    jobdesk: [
      'Mengelola keuangan BEM secara transparan',
      'Mencairkan dana kegiatan unit setelah disetujui institusi',
      'Memantau batas LPJ unit (maksimal 2 minggu setelah dana cair)',
      'Menyusun laporan keuangan berkala',
    ],
    proker: [],
    anggota: [
      { nama: 'Khoerima Zyarifah', jabatan: 'Bendahara II', foto: null },
    ],
  },
}

export const KEMENTERIAN = [
  {
    slug: 'dalam-negeri',
    label: 'Dalam Negeri',
    nama: 'Kementerian Dalam Negeri',
    deskripsi: 'Mengurus kehidupan internal organisasi: pembinaan, kaderisasi, dan kekompakan pengurus.',
    menteri: { nama: 'Adinda Nur Fatwa Putri', foto: null },
    anggota: [{ nama: 'Aura Benazir Maritza', foto: null }, { nama: 'Nabila Putri Azzahra', foto: null }, { nama: 'Juniarti Siadari', foto: null }, { nama: 'Rizqi Auliya Ramadhani', foto: null }],
    jobdesk: ['Pembinaan dan kaderisasi pengurus', 'Evaluasi kinerja antar kementerian', 'Menjaga kekompakan internal'],
    proker: [
      { judul: 'AKSARA KAMPUS ( SIMBOL GAGASAN DAN PEMIKIRAN KRITIS)', status: 'Perencanaan' },
      { judul: 'STUDENT VOICE CENTER', status: 'Perencanaan' },
    ],
  },
  {
    slug: 'luar-negeri',
    label: 'Luar Negeri',
    nama: 'Kementerian Luar Negeri',
    deskripsi: 'Menjalin hubungan dan kerja sama dengan BEM, organisasi, dan pihak eksternal.',
    menteri: { nama: 'Mohammad Nur Rizqi Zamzami', foto: null },
    anggota: [{ nama: 'Norma Zakiyatun Nisa', foto: null }, { nama: 'Muhammad Fatih Farhat', foto: null }, { nama: 'Jihan Nurfadiyah', foto: null }, { nama: 'Sabila Pasha', foto: null }],
    jobdesk: ['Menjalin relasi dengan BEM dan organisasi luar', 'Mewakili BEM pada forum eksternal', 'Membangun kolaborasi kegiatan'],
    proker: [
      { judul: 'KELAS RAKYAT', status: 'Selesai' },
    ],
  },
  {
    slug: 'sosial',
    label: 'Sosial',
    nama: 'Kementerian Sosial',
    deskripsi: 'Menggerakkan kepedulian sosial dan pengabdian kepada masyarakat.',
    menteri: { nama: 'Soffi Anindya', foto: null },
    anggota: [{ nama: 'Danang Bagus Auzan', foto: null }, { nama: 'Naila Rizkiyah', foto: null }, { nama: 'Nayya Aulia Rahmawati', foto: null }, { nama: 'Adelina Wajyu Safitri', foto: null }],
    jobdesk: ['Mengelola kegiatan pengabdian masyarakat', 'Penggalangan dana sosial', 'Advokasi kesejahteraan mahasiswa'],
    proker: [
      { judul: 'Kunjungan Panti Asuhan', status: 'Selesai' },
    ],
  },
  {
    slug: 'digital-komunikasi',
    label: 'Digital dan Komunikasi',
    nama: 'Kementerian Digital dan Komunikasi',
    deskripsi: 'Mengelola website, media sosial, publikasi, dan dokumentasi kegiatan BEM.',
    menteri: { nama: 'Novi Kusuma Wardani', foto: null },
    anggota: [{ nama: 'Ayunnda Puan Indy Sadiyo', foto: null }, { nama: 'Muhammad Labib Al Farisi', foto: null }, { nama: 'Hepy Suci Rahmadani', foto: null }, { nama: 'Alif Fajar Shidiq', foto: null }],
    jobdesk: ['Mengelola website dan media sosial BEM', 'Dokumentasi dan publikasi kegiatan', 'Menyebarkan informasi resmi kampus'],
    proker: [
      { judul: 'CREATIVE POSTER COMPETITION', status: 'Selesai' },
    ],
  },
  {
    slug: 'minat-bakat',
    label: 'Minat dan Bakat',
    nama: 'Kementerian Minat dan Bakat',
    deskripsi: 'Menjadi wadah pengembangan minat, bakat, dan prestasi mahasiswa.',
    menteri: { nama: 'Marcella GRace Sensiana Dhey', foto: null },
    anggota: [{ nama: 'Muhammad Ikrar Muslim', foto: null }, { nama: 'Muhammad Naelul Author', foto: null }, { nama: 'Muhammad Adam Ardabili', foto: null}, { nama: 'Luthfi Tri Maharani', foto: null}],
    jobdesk: ['Wadah pengembangan minat dan bakat', 'Koordinasi dengan UKM', 'Menyelenggarakan lomba antar mahasiswa'],
    proker: [
      { judul: 'TURNAMET E-SPORTS', status: 'Selesai' },
      { judul: 'TSEMINAR KEPEMUDAAN MINAT BAKAT', status: 'Perencanaan' },
    ],
  },
]
