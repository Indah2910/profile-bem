const modul = import.meta.glob('../assets/hero/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
})

const judul = (path) =>
  path.split('/').pop()
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_ ]*/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())

const dariFolder = Object.entries(modul)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({ id: path, src, caption: judul(path) }))

const CONTOH = [
  { id: 'contoh-1', src: null, caption: 'Tambahkan foto anggota di src/assets/hero' },
  { id: 'contoh-2', src: null, caption: 'Foto kegiatan BEM' },
  { id: 'contoh-3', src: null, caption: 'Foto kementerian' },
]

export const SLIDES = dariFolder.length ? dariFolder : CONTOH
