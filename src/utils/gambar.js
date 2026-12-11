export const TIPE_FOTO = ['image/jpeg', 'image/png', 'image/webp']
export const BATAS_MB = 10

// Mengembalikan pesan kesalahan, atau teks kosong jika berkas boleh dipakai.
export function periksaFile(file) {
  if (!TIPE_FOTO.includes(file.type)) return 'Format harus JPG, PNG, atau WebP.'
  if (file.size > BATAS_MB * 1024 * 1024) return `Ukuran foto maksimal ${BATAS_MB} MB.`
  return ''
}

// Mengecilkan foto di browser sebelum diunggah (hemat kuota dan membuat situs cepat dibuka).
export async function kompres(file, maxLebar = 1600, mutu = 0.82) {
  const bmp = await createImageBitmap(file)
  const skala = Math.min(1, maxLebar / bmp.width)
  const w = Math.round(bmp.width * skala)
  const h = Math.round(bmp.height * skala)
  const kanvas = document.createElement('canvas')
  kanvas.width = w
  kanvas.height = h
  kanvas.getContext('2d').drawImage(bmp, 0, 0, w, h)
  const ke = (tipe) => new Promise((r) => kanvas.toBlob(r, tipe, mutu))
  const webp = await ke('image/webp')
  return webp && webp.type === 'image/webp' ? webp : ke('image/jpeg')
}
