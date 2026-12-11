import { useMemo } from 'react'
import { KEMENTERIAN, PIMPINAN } from '../data/struktur'
import { ambilStruktur } from '../services/konten'
import useData from './useData'

const KOSONG = { pengurus: [], kelompok: [], proker: [] }
const orang = (r) => ({ nama: r.nama, jabatan: r.jabatan ?? '', foto: r.foto_url ?? null })
const prokerDari = (rows) => rows.map((r) => ({ judul: r.judul, status: r.status, waktu: r.waktu ?? '', keterangan: r.keterangan ?? '' }))

// Menggabungkan data contoh di kode dengan data asli dari database.
// Kelompok yang punya data di database (baris kelompok, pengurus, atau proker) memakai data database sepenuhnya
// untuk nama, anggota, dan program kerja. Ringkasan dan tugas memakai isi database bila diisi, kalau tidak dari kode.
// Kelompok yang belum punya data tetap memakai data contoh.
export function gabung(d) {
  const untuk = (grup) => {
    const info = d.kelompok.find((k) => k.grup === grup)
    const rows = d.pengurus.filter((r) => r.grup === grup)
    const proker = d.proker.filter((r) => r.grup === grup).sort((a, b) => a.urutan - b.urutan)
    return {
      info,
      kepala: rows.find((r) => r.peran === 'kepala'),
      anggota: rows.filter((r) => r.peran === 'anggota').sort((a, b) => a.urutan - b.urutan),
      proker,
      diatur: Boolean(info) || rows.length > 0 || proker.length > 0,
    }
  }

  const pimpinan = Object.fromEntries(Object.entries(PIMPINAN).map(([kunci, dasar]) => {
    const g = untuk(kunci)
    if (!g.diatur) return [kunci, dasar]
    const h = { ...dasar }
    if (g.kepala) { h.nama = g.kepala.nama; h.foto = g.kepala.foto_url ?? null }
    if (g.info?.ringkas) h.ringkas = g.info.ringkas
    if (g.info?.jobdesk?.length) h.jobdesk = g.info.jobdesk
    if (dasar.anggota) h.anggota = g.anggota.map(orang)
    if (dasar.proker) h.proker = prokerDari(g.proker)
    return [kunci, h]
  }))

  const kementerian = KEMENTERIAN.map((k) => {
    const g = untuk(k.slug)
    if (!g.diatur) return k
    return {
      ...k,
      menteri: g.kepala ? { nama: g.kepala.nama, foto: g.kepala.foto_url ?? null } : k.menteri,
      anggota: g.anggota.map((r) => ({ nama: r.nama, foto: r.foto_url ?? null })),
      proker: prokerDari(g.proker),
      deskripsi: g.info?.ringkas || k.deskripsi,
      jobdesk: g.info?.jobdesk?.length ? g.info.jobdesk : k.jobdesk,
    }
  })

  return { pimpinan, kementerian }
}

export default function useStruktur() {
  const { data, memuat } = useData('struktur', ambilStruktur, KOSONG)
  const hasil = useMemo(() => gabung(data ?? KOSONG), [data])
  return { ...hasil, memuat }
}
