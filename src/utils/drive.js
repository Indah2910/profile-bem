// Membuat link Google Drive (buka, pratinjau, unduh, salin) dari satu link berbagi.
const idDari = (url) => url?.match(/\/d\/([\w-]+)/)?.[1] ?? url?.match(/[?&]id=([\w-]+)/)?.[1] ?? null

export function jenisDrive(url) {
  if (!url) return null
  if (url.includes('docs.google.com/document')) return 'docs'
  if (url.includes('docs.google.com/spreadsheets')) return 'sheets'
  if (url.includes('docs.google.com/presentation')) return 'slides'
  if (url.includes('/folders/')) return 'folder'
  return 'file' // PDF, Word, dan berkas lain yang diunggah ke Drive
}

export const LABEL_JENIS = { docs: 'Google Docs', sheets: 'Google Sheets', slides: 'Google Slides', file: 'Berkas Drive', folder: 'Folder' }

const BASIS = { docs: 'https://docs.google.com/document/d/', sheets: 'https://docs.google.com/spreadsheets/d/', slides: 'https://docs.google.com/presentation/d/' }
const EKSPOR = { docs: 'export?format=docx', sheets: 'export?format=xlsx', slides: 'export?format=pptx' }

export function linkPratinjau(url) {
  const id = idDari(url), j = jenisDrive(url)
  if (!id || j === 'folder') return null
  return j === 'file' ? `https://drive.google.com/file/d/${id}/preview` : `${BASIS[j]}${id}/preview`
}

export function linkUnduh(url) {
  const id = idDari(url), j = jenisDrive(url)
  if (!id || j === 'folder') return null
  return j === 'file' ? `https://drive.google.com/uc?export=download&id=${id}` : `${BASIS[j]}${id}/${EKSPOR[j]}`
}

// Hanya untuk Docs, Sheets, dan Slides: membuat salinan template ke Drive pengguna.
export function linkSalinan(url) {
  const id = idDari(url), j = jenisDrive(url)
  return id && BASIS[j] ? `${BASIS[j]}${id}/copy` : null
}
