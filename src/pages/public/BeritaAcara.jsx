
import { useState } from 'react'
import { Link } from 'react-router-dom'

import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Button from '../../components/ui/Button'
import { inputCls } from '../../components/ui/Field'

import useBeritaAcara from '../../hooks/useBeritaAcara'
import { supabase } from '../../lib/supabase'

import {
  ambilDaftar,
  tanggal,
  urlFoto,
} from '../../services/beritaAcara'

const PER_HALAMAN = 9

export default function BeritaAcara() {
  const { data, memuat, galat, muat } = useBeritaAcara(ambilDaftar)

  const [f, setF] = useState({
    cari: '',
    unit: '',
    tahun: '',
  })

  const [hal, setHal] = useState(1)

  if (!supabase) return <PesanKonfigurasi />

  const semua = data ?? []

  const daftarUnit = [
    ...new Set(
      semua
        .map((b) => b.unit_pelaksana)
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b, 'id'))

  const daftarTahun = [
    ...new Set(
      semua
        .map((b) => Number(b.tahun))
        .filter(Boolean)
    ),
  ].sort((a, b) => b - a)

  const hasil = semua.filter((b) => {
    const cocokCari = (b.judul ?? '')
      .toLowerCase()
      .includes(f.cari.trim().toLowerCase())

    const cocokUnit =
      !f.unit || b.unit_pelaksana === f.unit

    const cocokTahun =
      !f.tahun || Number(b.tahun) === Number(f.tahun)

    return cocokCari && cocokUnit && cocokTahun
  })

  const total = Math.ceil(hasil.length / PER_HALAMAN)

  const ubah = (k) => (e) => {
    setF((sebelumnya) => ({
      ...sebelumnya,
      [k]: e.target.value,
    }))
    setHal(1)
  }

  const tampil = hasil.slice(
    (hal - 1) * PER_HALAMAN,
    hal * PER_HALAMAN
  )

  return (
    <main className="min-h-screen bg-cream">

      {/* HEADER */}
      <section className="border-b border-gold/30 bg-[#FFFCF7]">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                Arsip Organisasi Mahasiswa
              </p>

              <h1 className="mt-1 text-2xl font-bold text-maroon sm:text-3xl">
                Berita Acara
              </h1>

              <p className="mt-1 text-sm text-maroon/60">
                Dokumentasi kegiatan organisasi mahasiswa UHN.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KONTEN UTAMA */}
      <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9 lg:px-8">

        {/* FILTER PENCARIAN */}
        <div className="mb-8 rounded-2xl border border-gold/30 bg-[#FFFCF7] p-4 shadow-sm sm:p-5">

          <div className="grid gap-3 md:grid-cols-[1fr_240px_150px]">

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-maroon/50">
                ⌕
              </span>

              <input
                className={`${inputCls} pl-11`}
                placeholder="Cari nama program kerja..."
                aria-label="Cari program kerja"
                value={f.cari}
                onChange={ubah('cari')}
              />
            </div>

            <select
              className={inputCls}
              aria-label="Filter organisasi"
              value={f.unit}
              onChange={ubah('unit')}
            >
              <option value="">Semua Organisasi</option>

              {daftarUnit.map((unit) => (
                <option key={unit} value={unit}>
                  {unit}
                </option>
              ))}
            </select>

            <select
              className={inputCls}
              aria-label="Filter tahun"
              value={f.tahun}
              onChange={ubah('tahun')}
            >
              <option value="">Semua Tahun</option>

              {daftarTahun.map((tahun) => (
                <option key={tahun} value={tahun}>
                  {tahun}
                </option>
              ))}
            </select>

          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gold/20 pt-4">

            <p className="text-sm text-maroon/60">
              Menampilkan{' '}
              <strong className="text-maroon">
                {hasil.length}
              </strong>{' '}
              arsip kegiatan
            </p>

            {(f.cari || f.unit || f.tahun) && (
              <button
                type="button"
                onClick={() => {
                  setF({
                    cari: '',
                    unit: '',
                    tahun: '',
                  })
                  setHal(1)
                }}
                className="text-sm font-semibold text-maroon transition hover:text-gold"
              >
                Reset Filter ×
              </button>
            )}

          </div>
        </div>

        {/* LOADING */}
        {memuat ? (

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((x) => (
              <div
                key={x}
                className="animate-pulse overflow-hidden rounded-2xl bg-[#FFFCF7]"
              >
                <div className="aspect-video bg-sand" />

                <div className="space-y-3 p-5">
                  <div className="h-4 w-1/3 rounded bg-sand" />
                  <div className="h-6 w-3/4 rounded bg-sand" />
                  <div className="h-4 w-full rounded bg-sand" />
                </div>
              </div>
            ))}
          </div>

        ) : galat ? (

          /* ERROR */
          <div className="rounded-2xl border border-gold/30 bg-[#FFFCF7] p-12 text-center">
            <h3 className="font-bold text-maroon">
              Arsip gagal dimuat
            </h3>

            <p className="my-3 text-sm text-maroon/60">
              Periksa koneksi database dan coba kembali.
            </p>

            <Button onClick={muat}>
              Muat Ulang
            </Button>
          </div>

        ) : hasil.length === 0 ? (

          /* DATA KOSONG */
          <div className="rounded-2xl border border-dashed border-gold/50 bg-[#FFFCF7] px-5 py-16 text-center">

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sand text-3xl text-maroon">
              ▤
            </div>

            <h3 className="text-xl font-bold text-maroon">
              Belum Ada Arsip Kegiatan
            </h3>

            <p className="mt-2 text-sm text-maroon/60">
              {semua.length
                ? 'Tidak ada kegiatan yang sesuai dengan pencarian.'
                : 'Dokumentasi kegiatan belum ditambahkan.'}
            </p>

          </div>

        ) : (

          /* DAFTAR BERITA ACARA */
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {tampil.map((b) => (
                <Link
                  key={b.id}
                  to={`/berita-acara/${b.id}`}
                  className="group flex min-w-0"
                >
                  <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-gold/30 bg-[#FFFCF7] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">

                    {/* FOTO SAMPUL */}
                    <div className="relative overflow-hidden bg-sand">

                      {b.foto_sampul ? (
                        <img
                          src={urlFoto(b.foto_sampul)}
                          alt={b.judul}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex aspect-[16/10] items-center justify-center bg-sand">
                          <span className="text-sm font-medium text-maroon/50">
                            Foto belum tersedia
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-maroon/50 via-transparent to-transparent" />

                      <span className="absolute bottom-4 left-4 max-w-[85%] truncate rounded-full border border-white/30 bg-maroon/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        {b.unit_pelaksana}
                      </span>

                    </div>

                    {/* INFORMASI KEGIATAN */}
                    <div className="flex flex-1 flex-col p-5">

                      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-maroon/55">
                        <span className="text-gold">▦</span>
                        {tanggal(b.tanggal_pelaksanaan)}
                      </div>

                      <h3 className="line-clamp-2 text-xl font-bold leading-snug text-maroon transition group-hover:text-gold">
                        {b.judul}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-maroon/65">
                        {b.deskripsi}
                      </p>

                      <div className="mt-auto pt-5">

                        <div className="mb-4 flex items-center gap-2 text-xs text-maroon/55">
                          <span className="text-gold">⌖</span>

                          <span className="line-clamp-1">
                            {b.tempat}
                          </span>
                        </div>

                        <div className="flex items-center justify-between border-t border-gold/25 pt-4">

                          <span className="text-sm font-bold text-maroon">
                            Lihat Berita Acara
                          </span>

                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-maroon transition group-hover:bg-maroon group-hover:text-white">
                            →
                          </span>

                        </div>
                      </div>

                    </div>
                  </article>
                </Link>
              ))}

            </div>

            {/* PAGINATION */}
            {total > 1 && (
              <nav
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
                aria-label="Pagination"
              >

                <button
                  type="button"
                  disabled={hal === 1}
                  onClick={() => setHal((v) => v - 1)}
                  className="rounded-lg border border-gold/40 bg-[#FFFCF7] px-4 py-2 text-sm font-semibold text-maroon disabled:opacity-40"
                >
                  ← Sebelumnya
                </button>

                {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
                  <button
                    type="button"
                    key={n}
                    onClick={() => setHal(n)}
                    aria-current={n === hal ? 'page' : undefined}
                    className={`h-10 min-w-10 rounded-lg px-3 text-sm font-bold transition ${
                      n === hal
                        ? 'bg-maroon text-white'
                        : 'border border-gold/30 bg-[#FFFCF7] text-maroon hover:bg-sand'
                    }`}
                  >
                    {n}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={hal === total}
                  onClick={() => setHal((v) => v + 1)}
                  className="rounded-lg border border-gold/40 bg-[#FFFCF7] px-4 py-2 text-sm font-semibold text-maroon disabled:opacity-40"
                >
                  Selanjutnya →
                </button>

              </nav>
            )}
          </>
        )}

      </section>
    </main>
  )
}
