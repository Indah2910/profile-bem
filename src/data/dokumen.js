// SOP, template proposal, template LPJ, dan template surat. Berkas disimpan di Google Drive BEM.
// Cara mengisi: di Drive klik Bagikan > "Siapa saja yang memiliki link" > Pelihat, salin link-nya
// ke `url`. Kosongkan `url` kalau berkasnya belum ada (kartu menampilkan "Segera tersedia").
// Judul dan deskripsi di bawah adalah contoh, silakan ganti.

export const FOLDER_DRIVE = '' // link folder Google Drive utama BEM (opsional)

export const KATEGORI = [
  { id: 'sop', label: 'SOP' },
  { id: 'proposal', label: 'Template Proposal' },
  { id: 'lpj', label: 'Template LPJ' },
  { id: 'surat', label: 'Surat' },
]

export const DOKUMEN = [
  { id: 'sop-proposal', kategori: 'sop', judul: 'SOP Pengajuan Proposal', deskripsi: 'Alur, syarat, dan tenggat pengajuan proposal kegiatan unit.', url: 'https://drive.google.com/drive/folders/1CvJKbdtQemQ-hlL4qnkW7E6nmtmeJu9U' },
  { id: 'tpl-proposal', kategori: 'proposal', judul: 'Template Proposal Kegiatan', deskripsi: 'Format baku proposal: latar belakang, tujuan, susunan panitia, dan rencana kegiatan.', url: 'https://drive.google.com/drive/folders/1VZQRDfHssKr8TswJJmm4j9EF8NTtiPnU' },
  { id: 'tpl-lpj', kategori: 'lpj', judul: 'Template LPJ Kegiatan', deskripsi: 'Format laporan pertanggungjawaban kegiatan beserta rekap keuangan.', url: 'https://drive.google.com/drive/folders/1VZQRDfHssKr8TswJJmm4j9EF8NTtiPnU' },
  { id: 'srt-izin', kategori: 'surat', judul: 'Surat Kegiatan', deskripsi: 'Template surat permohonan, peminjaman dan surat undangan.', url: 'https://drive.google.com/drive/folders/1KpN_ScEwvIBP3AcQrU5kbX0iYNuVkQ2u' },
]
