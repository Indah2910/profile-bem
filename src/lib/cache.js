// Penyimpan sementara agar beberapa komponen yang meminta data sama tidak mengunduh dua kali.
// bersihkan(kunci) dipanggil setiap kali admin mengubah data: cache dihapus dan komponen yang sedang tampil
// (misalnya logo di sidebar) otomatis memuat ulang data terbaru.
const simpan = new Map()
const pendengar = new Map()

export function ambil(kunci, pengambil) {
  if (!simpan.has(kunci)) {
    simpan.set(kunci, pengambil().catch((e) => { simpan.delete(kunci); throw e }))
  }
  return simpan.get(kunci)
}

export function langgan(kunci, fn) {
  const set = pendengar.get(kunci) ?? new Set()
  set.add(fn)
  pendengar.set(kunci, set)
  return () => set.delete(fn)
}

export function bersihkan(kunci) {
  if (kunci) simpan.delete(kunci)
  else simpan.clear()
  const daftar = kunci ? [kunci] : [...pendengar.keys()]
  daftar.forEach((k) => pendengar.get(k)?.forEach((fn) => fn()))
}
