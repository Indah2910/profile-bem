const hari = (n) => new Date(Date.now() - n * 86400000).toISOString()

export const BATAS_LPJ_HARI = 14 // LPJ maksimal 2 minggu setelah dana cair

export const LANGKAH = [
  { kunci: 'diupload', judul: 'Diupload', deskripsi: 'Unit mengunggah proposal kegiatan.', pic: 'Unit' },
  { kunci: 'dikoreksi', judul: 'Dikoreksi', deskripsi: 'Sekretaris memeriksa, unit merevisi bila perlu.', pic: 'Sekretaris' },
  { kunci: 'selesai_koreksi', judul: 'Selesai koreksi', deskripsi: 'Proposal dinyatakan layak.', pic: 'Sekretaris' },
  { kunci: 'ttd_bem', judul: 'Tanda tangan BEM', deskripsi: 'Proposal diajukan ke BEM untuk ditandatangani.', pic: 'Presiden Mahasiswa & Sekretaris' },
  { kunci: 'institusi', judul: 'Naik ke institusi', deskripsi: 'Proposal diserahkan ke pihak institusi.', pic: 'Unit' },
  { kunci: 'acc', judul: 'Disetujui institusi', deskripsi: 'Institusi memberi persetujuan (ACC).', pic: 'Institusi' },
  { kunci: 'pencairan', judul: 'Pencairan dana', deskripsi: 'Bendahara mencairkan dana ke unit.', pic: 'Bendahara' },
]


export const PROPOSAL = [
  { id: 'PRP-014', judul: 'Pentas Seni Budaya Kampus', unit: 'UKM Seni', nominal: 6500000, langkah: 1, revisi: true,
    catatan: 'RAB halaman 3 belum sesuai format. Mohon revisi dan unggah ulang.', diperbarui: hari(1), cair: null, lpj: null },
  { id: 'PRP-015', judul: 'Seminar Nasional Teknologi Informasi', unit: 'HIMA Informatika', nominal: 8000000, langkah: 3, diperbarui: hari(2), cair: null, lpj: null },
  { id: 'PRP-016', judul: 'Turnamen Futsal Antar Fakultas', unit: 'UKM Olahraga', nominal: 5000000, langkah: 4, diperbarui: hari(4), cair: null, lpj: null },
  { id: 'PRP-017', judul: 'Pelatihan Jurnalistik Dasar', unit: 'UKM Jurnalistik', nominal: 2500000, langkah: 6, diperbarui: hari(1), cair: null, lpj: null },
  { id: 'PRP-011', judul: 'Perkemahan Penegak Pramuka', unit: 'UKM Pramuka', nominal: 4500000, langkah: 6, diperbarui: hari(5), cair: hari(5), lpj: { status: 'belum', diunggah: null } },
  { id: 'PRP-009', judul: 'Workshop Kewirausahaan', unit: 'HIMA Manajemen', nominal: 3500000, langkah: 6, diperbarui: hari(2), cair: hari(11), lpj: { status: 'dikoreksi', diunggah: hari(2) } },
  { id: 'PRP-006', judul: 'Donor Darah Kampus', unit: 'UKM Olahraga', nominal: 4000000, langkah: 6, diperbarui: hari(30), cair: hari(30), lpj: { status: 'belum', diunggah: null } },
  { id: 'PRP-003', judul: 'Lomba Debat Mahasiswa', unit: 'UKM Debat', nominal: 5500000, langkah: 6, diperbarui: hari(35), cair: hari(45), lpj: { status: 'selesai', diunggah: hari(35) } },
]
