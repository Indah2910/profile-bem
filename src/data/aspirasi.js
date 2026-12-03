export const KATEGORI_ASPIRASI = [
  'Akademik',
  'Fasilitas Kampus',
  'Kegiatan Mahasiswa',
  'Minat dan Bakat',
  'Beasiswa dan Keuangan',
  'Lainnya',
]

export const STATUS_ASPIRASI = ['Baru', 'Dibaca', 'Ditindaklanjuti', 'Selesai']

// Warna Pill untuk setiap status
export const NADA_STATUS = { Baru: 'brand', Dibaca: 'mu', Ditindaklanjuti: 'wip', Selesai: 'ok' }

// Batas panjang teks (harus sama dengan aturan di supabase/schema.sql)
export const BATAS = { judul: 120, isi: 2000, isiMin: 15 }
