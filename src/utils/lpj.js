import { BATAS_LPJ_HARI } from '../data/proposal'

const HARI = 86400000

export const tgl = (iso) => new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
export const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID')

// Batas unggah LPJ = tanggal dana cair + 14 hari.
export const batasLpj = (cair) => new Date(new Date(cair).getTime() + BATAS_LPJ_HARI * HARI)
export const sisaHari = (cair) => Math.ceil((batasLpj(cair) - Date.now()) / HARI)

// LPJ dianggap terlambat jika diunggah setelah batas, atau belum diunggah padahal batas sudah lewat.
export function terlambat(p) {
  if (!p.cair || !p.lpj) return false
  const batas = batasLpj(p.cair)
  return p.lpj.diunggah ? new Date(p.lpj.diunggah) > batas : Date.now() > batas
}

export function infoLpj(p) {
  if (!p.cair) return { label: 'Menunggu dana cair', nada: 'mu' }
  const { status } = p.lpj
  if (status === 'selesai') return { label: 'LPJ selesai', nada: 'ok' }
  if (status === 'dikoreksi') return { label: 'LPJ sedang dikoreksi', nada: 'wip' }
  if (status === 'diupload') return { label: 'LPJ diupload, menunggu koreksi', nada: 'wip' }
  const s = sisaHari(p.cair)
  if (s < 0) return { label: `Terlambat ${-s} hari`, nada: 'bad' }
  return { label: `Sisa ${s} hari`, nada: s <= 3 ? 'bad' : 'wip' }
}
