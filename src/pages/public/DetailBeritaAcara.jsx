
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import Modal from '../../components/ui/Modal'

import useBeritaAcara from '../../hooks/useBeritaAcara'
import { supabase } from '../../lib/supabase'

import {
  ambilDetail,
  tanggal,
  urlFoto,
} from '../../services/beritaAcara'

export default function DetailBeritaAcara() {
  const { id } = useParams()

  const { data: b, memuat, galat } =
    useBeritaAcara(ambilDetail, id)

  const [besar, setBesar] = useState(null)

  if (!supabase) return <PesanKonfigurasi />

  if (memuat) {
    return (
      <main className="min-h-screen bg-cream px-4 py-24 text-center">
        <p className="font-medium text-maroon/60">
          Memuat arsip berita acara...
        </p>
      </main>
    )
  }

  if (galat || !b) {
    return (
      <main className="min-h-screen bg-cream px-4 py-24 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border border-gold/30 bg-[#FFFCF7] p-10">
          <h1 className="text-2xl font-bold text-maroon">
            Berita Acara Tidak Ditemukan
          </h1>

          <p className="my-4 text-sm text-maroon/60">
            Data kegiatan tidak tersedia atau gagal dimuat.
          </p>

          <Link
            to="/berita-acara"
            className="font-semibold text-maroon hover:underline"
          >
            ← Kembali ke Arsip
          </Link>
        </div>
      </main>
    )
  }

  const dokumentasi = b.berita_acara_foto ?? []

  const kembali = (
    <Link
      to="/berita-acara"
      className="inline-flex items-center gap-2 text-sm font-semibold text-maroon transition hover:text-gold"
    >
      <span>←</span>
      Kembali ke Berita Acara
    </Link>
  )

  return (
    <main className="min-h-screen bg-cream pb-16">

      {/* HERO */}
      <section className="relative overflow-hidden bg-maroon-dark">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              UNIVERSITAS HARKAT NEGERI
            </span>

            <h1 className="mt-3 text-3xl font-bold text-[#FFFCF7] sm:text-4xl">
              Arsip Berita Acara
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-sand/80">
              Pusat dokumentasi dan arsip kegiatan seluruh
              Organisasi Mahasiswa Universitas Harkat Negeri.
            </p>
          </div>

          {/* Foto sampul */}
          <div className="overflow-hidden rounded-2xl border border-gold/30 bg-maroon shadow-2xl">
            <img
              src={urlFoto(b.foto_sampul)}
              alt={b.judul}
              className="aspect-video max-h-[560px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ISI DETAIL */}
      <article className="mx-auto -mt-2 max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Judul kegiatan */}
        <header className="relative rounded-b-2xl border border-gold/30 bg-[#FFFCF7] p-6 shadow-sm sm:p-9">

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sand px-4 py-2 text-xs font-bold text-maroon">
              {b.unit_pelaksana}
            </span>

            <span className="text-xs font-medium text-maroon/50">
              ARSIP KEGIATAN
            </span>
          </div>

          <h2 className="mt-5 break-words text-3xl font-bold leading-tight text-maroon sm:text-4xl">
            {b.judul}
          </h2>

          <div className="mt-5 h-1 w-20 rounded-full bg-gold" />

          <p className="mt-4 text-sm text-maroon/60">
            Dokumentasi kegiatan organisasi mahasiswa
            Universitas Harkat Negeri.
          </p>
        </header>

        {/* INFORMASI KEGIATAN */}
        <section className="mt-8">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              INFORMASI KEGIATAN
            </p>

            <h3 className="mt-2 text-2xl font-bold text-maroon">
              Detail Pelaksanaan
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <Info
              icon="calendar-days"
              label="Tanggal Pelaksanaan"
              value={tanggal(b.tanggal_pelaksanaan)}
            />

            <Info
              icon="landmark"
              label="Organisasi Pelaksana"
              value={b.unit_pelaksana}
            />

            <Info
              icon="map-pin"
              label="Tempat Pelaksanaan"
              value={b.tempat}
            />

          </div>
        </section>

        {/* DESKRIPSI */}
        <section className="mt-12">

          <div className="mb-5 flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-maroon text-sand">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-6 w-6"
              >
                <path d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/>
                <path d="M14 3v5h5M9 13h6M9 17h6"/>
              </svg>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                URAIAN KEGIATAN
              </p>

              <h3 className="text-2xl font-bold text-maroon">
                Deskripsi Pelaksanaan
              </h3>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gold/30 bg-[#FFFCF7] shadow-sm">

            {/* Garis dekorasi */}
            <div className="h-1.5 bg-gradient-to-r from-maroon via-gold to-sand" />

            <div className="p-6 sm:p-10">

              <div className="mb-7 flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-gold" />

                <span className="text-sm font-semibold text-maroon/70">
                  Uraian Berita Acara
                </span>
              </div>

              <div className="max-w-none">
                <p className="whitespace-pre-wrap break-words text-justify text-[15px] leading-8 text-[#493832] sm:text-base sm:leading-9">
                  {b.deskripsi}
                </p>
              </div>

              <div className="mt-9 border-t border-gold/25 pt-5">
                <p className="text-xs font-medium italic leading-relaxed text-maroon/50">
                  Arsip dokumentasi kegiatan
                  {` ${b.unit_pelaksana} `}
                  Universitas Harkat Negeri.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* DOKUMENTASI */}
        <section className="mt-12">

          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
                GALERI KEGIATAN
              </p>

              <h3 className="mt-2 text-2xl font-bold text-maroon">
                Dokumentasi Kegiatan
              </h3>

              <p className="mt-2 text-sm text-maroon/60">
                Rekaman visual pelaksanaan kegiatan.
              </p>
            </div>

            <span className="rounded-full border border-gold/40 bg-[#FFFCF7] px-4 py-2 text-xs font-semibold text-maroon">
              {dokumentasi.length} Foto
            </span>
          </div>

          {dokumentasi.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gold/50 bg-[#FFFCF7] p-12 text-center">
              <p className="font-medium text-maroon">
                Dokumentasi belum tersedia.
              </p>

              <p className="mt-2 text-sm text-maroon/50">
                Foto kegiatan belum diunggah.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

              {dokumentasi.map((foto, i) => (
                <button
                  type="button"
                  key={foto.id}
                  onClick={() => setBesar(foto)}
                  className="group relative overflow-hidden rounded-xl border border-gold/30 bg-sand shadow-sm"
                >
                  <img
                    src={urlFoto(foto.foto_url)}
                    alt={`Dokumentasi ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-maroon/0 transition group-hover:bg-maroon/40">
                    <span className="scale-90 rounded-full bg-[#FFFCF7] px-4 py-2 text-xs font-bold text-maroon opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                      Lihat Foto
                    </span>
                  </div>
                </button>
              ))}

            </div>
          )}
        </section>

        {/* PENUTUP */}
        <footer className="mt-14 overflow-hidden rounded-2xl bg-maroon-dark p-8 text-center shadow-lg sm:p-10">

          <div className="mx-auto mb-4 h-1 w-16 rounded-full bg-gold" />

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            UNIVERSITAS HARKAT NEGERI
          </p>

          <h3 className="mt-3 text-xl font-bold text-[#FFFCF7]">
            Arsip Berita Acara
          </h3>

          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-sand/70">
            Menjadi bagian dari dokumentasi dan rekam jejak
            kegiatan organisasi mahasiswa Universitas Harkat Negeri.
          </p>

          <Link
            to="/berita-acara"
            className="mt-7 inline-flex items-center gap-2 rounded-lg border border-gold/60 px-6 py-3 text-sm font-semibold text-sand transition hover:bg-gold hover:text-maroon-dark"
          >
            ← Kembali ke Arsip
          </Link>
        </footer>

      </article>

      {/* MODAL FOTO */}
      {besar && (
        <Modal
          judul="Dokumentasi Kegiatan"
          lebar="max-w-5xl"
          onTutup={() => setBesar(null)}
        >
          <div className="flex flex-col items-center gap-3">
            <img
              src={urlFoto(besar.foto_url)}
              alt="Dokumentasi kegiatan"
              className="max-h-[75vh] w-auto rounded-xl object-contain"
            />

            <p className="text-xs text-maroon/60">
              Dokumentasi kegiatan {b.unit_pelaksana}
            </p>
          </div>
        </Modal>
      )}

    </main>
  )
}

// Komponen informasi
function Info({ icon, label, value }) {
  const icons = {
    'calendar-days': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M16 3v4M8 3v4M3 10h18"/>
      </svg>
    ),
    landmark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
        <path d="m3 9 9-6 9 6M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18M2 9h20"/>
      </svg>
    ),
    'map-pin': (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
        <circle cx="12" cy="10" r="2.5"/>
      </svg>
    ),
  }

  return (
    <div className="group rounded-2xl border border-gold/30 bg-[#FFFCF7] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-maroon transition group-hover:bg-maroon group-hover:text-sand">
        {icons[icon]}
      </div>

      <p className="text-xs font-semibold uppercase tracking-wide text-maroon/50">
        {label}
      </p>

      <p className="mt-2 break-words text-base font-bold leading-relaxed text-maroon">
        {value || '-'}
      </p>

      <div className="mt-4 h-0.5 w-10 rounded-full bg-gold/70"/>
    </div>
  )
}
