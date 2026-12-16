
import { useEffect, useState } from 'react'

import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field, { inputCls } from '../../components/ui/Field'
import Konfirmasi from '../../components/ui/Konfirmasi'

import useBeritaAcara from '../../hooks/useBeritaAcara'

import {
  ambilDaftar,
  ambilDetail,
  hapusBerita,
  namaUnit,
  simpanBerita,
  tanggal,
  urlFoto,
} from '../../services/beritaAcara'

import { periksaFile } from '../../utils/gambar'

// Form tambah dan edit
function Formulir({ awal, onSelesai, onBatal }) {
  const [f, setF] = useState({
    judul: awal?.judul ?? '',
    tanggal_pelaksanaan: awal?.tanggal_pelaksanaan ?? '',
    unit_pelaksana: awal?.unit_pelaksana ?? '',
    tempat: awal?.tempat ?? '',
    deskripsi: awal?.deskripsi ?? '',
  })

  const [sampul, setSampul] = useState(null)
  const [fotoBaru, setFotoBaru] = useState([])
  const [fotoHapus, setFotoHapus] = useState([])

  const [preview, setPreview] = useState('')
  const [galat, setGalat] = useState('')
  const [busy, setBusy] = useState(false)

  const [previewBaru, setPreviewBaru] = useState([])

  useEffect(() => {
    if (!sampul) {
      setPreview('')
      return
    }

    const url = URL.createObjectURL(sampul)
    setPreview(url)

    return () => URL.revokeObjectURL(url)
  }, [sampul])

  useEffect(() => {
    const urls = fotoBaru.map((file) =>
      URL.createObjectURL(file)
    )

    setPreviewBaru(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [fotoBaru])

  const set = (k) => (e) => {
    setF((v) => ({
      ...v,
      [k]: e.target.value,
    }))
  }

  const pilihSampul = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    const pesan = periksaFile(file)

    if (pesan) {
      setGalat(pesan)
      e.target.value = ''
      return
    }

    setGalat('')
    setSampul(file)
  }

  const pilihFoto = (e) => {
    const files = [...(e.target.files ?? [])]

    if (!files.length) return

    const pesan = files.map(periksaFile).find(Boolean)

    if (pesan) {
      setGalat(pesan)
      e.target.value = ''
      return
    }

    setGalat('')
    setFotoBaru((v) => [...v, ...files])
    e.target.value = ''
  }

  const hapusFotoBaru = (index) => {
    setFotoBaru((v) =>
      v.filter((_, i) => i !== index)
    )
  }

  const simpan = async (e) => {
    e.preventDefault()

    const data = Object.fromEntries(
      Object.entries(f).map(([k, v]) => [
        k,
        v.trim(),
      ])
    )

    if (data.judul.length < 3) {
      return setGalat('Nama kegiatan minimal 3 karakter.')
    }

    if (!data.unit_pelaksana) {
      return setGalat('Nama organisasi wajib diisi.')
    }

    if (data.tempat.length < 2) {
      return setGalat('Tempat pelaksanaan wajib diisi.')
    }

    if (data.deskripsi.length < 10) {
      return setGalat('Deskripsi minimal 10 karakter.')
    }

    if (!awal && !sampul) {
      return setGalat('Foto sampul wajib dipilih.')
    }

    setBusy(true)
    setGalat('')

    try {
      await simpanBerita({
        awal,
        data,
        sampul,
        fotoBaru,
        fotoHapus,
      })

      onSelesai(
        awal
          ? 'Berita acara berhasil diperbarui.'
          : 'Berita acara berhasil ditambahkan.'
      )
    } catch (error) {
      setGalat(
        `Gagal menyimpan: ${error.message}`
      )

      setBusy(false)
    }
  }

  return (
    <Card className="space-y-6">

      {/* Header form */}
      <div className="border-b border-stone-100 pb-4">
        <h2 className="text-xl font-bold text-maroon">
          {awal ? 'Ubah Berita Acara' : 'Tambah Berita Acara'}
        </h2>

        <p className="mt-1 text-sm text-stone-500">
          Lengkapi informasi kegiatan dan dokumentasi.
        </p>
      </div>

      <form onSubmit={simpan} className="space-y-6">

        {/* Informasi kegiatan */}
        <section className="space-y-4">
          <h3 className="font-bold text-maroon">
            01. Informasi Kegiatan
          </h3>

          <Field label="Nama Kegiatan">
            <input
              required
              maxLength={160}
              className={inputCls}
              placeholder="Masukkan nama kegiatan"
              value={f.judul}
              onChange={set('judul')}
            />
          </Field>

          <Field label="Tanggal Pelaksanaan">
            <input
              required
              type="date"
              className={inputCls}
              value={f.tanggal_pelaksanaan}
              onChange={set('tanggal_pelaksanaan')}
            />
          </Field>

          <Field
            label="Organisasi Pelaksana"
            hint="Tuliskan nama organisasi mahasiswa yang menyelenggarakan kegiatan."
          >
            <input
              required
              maxLength={160}
              className={inputCls}
              placeholder="Contoh: UKM Musik Universitas Harkat Negeri"
              value={f.unit_pelaksana}
              onChange={set('unit_pelaksana')}
            />
          </Field>

          <Field label="Tempat Pelaksanaan">
            <input
              required
              maxLength={160}
              className={inputCls}
              placeholder="Contoh: Aula Kampus Mataram"
              value={f.tempat}
              onChange={set('tempat')}
            />
          </Field>
        </section>

        {/* Deskripsi */}
        <section className="space-y-4 border-t border-stone-100 pt-5">
          <h3 className="font-bold text-maroon">
            02. Isi Berita Acara
          </h3>

          <Field
            label="Deskripsi / Isi Berita Acara"
            hint="Tuliskan latar belakang, tujuan, jalannya kegiatan, hasil, dan informasi lainnya."
          >
            <textarea
              required
              maxLength={10000}
              rows={8}
              className={`${inputCls} min-h-48`}
              placeholder="Tuliskan isi berita acara..."
              value={f.deskripsi}
              onChange={set('deskripsi')}
            />
          </Field>
        </section>

        {/* Foto */}
        <section className="space-y-4 border-t border-stone-100 pt-5">
          <h3 className="font-bold text-maroon">
            03. Dokumentasi Kegiatan
          </h3>

          <Field
            label="Foto Sampul"
            hint="Format JPG, PNG, atau WebP."
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className={inputCls}
              onChange={pilihSampul}
            />
          </Field>

          {(preview || awal?.foto_sampul) && (
            <div>
              <p className="mb-2 text-sm font-medium">
                Preview Foto Sampul
              </p>

              <img
                src={
                  preview ||
                  urlFoto(awal?.foto_sampul)
                }
                alt="Preview sampul"
                className="aspect-video max-h-64 w-full rounded-xl object-cover"
              />
            </div>
          )}

          <Field
            label="Foto Dokumentasi"
            hint="Pilih beberapa foto sekaligus."
          >
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp"
              className={inputCls}
              onChange={pilihFoto}
            />
          </Field>

          {/* Dokumentasi lama */}
          {awal?.berita_acara_foto?.length > 0 && (
            <div>
              <p className="mb-3 text-sm font-semibold">
                Dokumentasi Tersimpan
              </p>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {awal.berita_acara_foto.map((x) => {
                  const dihapus = fotoHapus.some(
                    (y) => y.id === x.id
                  )

                  return (
                    <div key={x.id}>
                      <img
                        src={urlFoto(x.foto_url)}
                        alt=""
                        className={`aspect-square w-full rounded-lg object-cover ${
                          dihapus ? 'opacity-30' : ''
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => {
                          setFotoHapus((v) =>
                            dihapus
                              ? v.filter((y) => y.id !== x.id)
                              : [...v, x]
                          )
                        }}
                        className="mt-2 text-xs font-semibold text-red-700"
                      >
                        {dihapus ? 'Batal hapus' : 'Hapus foto'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Dokumentasi baru */}
          {previewBaru.length > 0 && (
            <div>
              <p className="mb-3 text-sm font-semibold">
                Foto Baru
              </p>

              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {previewBaru.map((url, i) => (
                  <div key={`${url}-${i}`}>
                    <img
                      src={url}
                      alt={`Foto baru ${i + 1}`}
                      className="aspect-square w-full rounded-lg object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => hapusFotoBaru(i)}
                      className="mt-2 text-xs font-semibold text-red-700"
                    >
                      Hapus foto
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {galat && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 p-3 text-sm text-red-800"
          >
            {galat}
          </p>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-stone-100 pt-5">
          <Button
            type="button"
            variant="outline"
            onClick={onBatal}
            disabled={busy}
          >
            Batal
          </Button>

          <Button type="submit" disabled={busy}>
            {busy ? 'Menyimpan...' : 'Simpan Berita Acara'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

// Halaman utama pengelolaan
export default function KelolaBeritaAcara() {
  const { data, memuat, galat, muat } =
    useBeritaAcara(ambilDaftar)

  const [form, setForm] = useState(null)
  const [hapus, setHapus] = useState(null)

  const [busy, setBusy] = useState(false)
  const [notif, setNotif] = useState('')

  const [cari, setCari] = useState('')
  const [unit, setUnit] = useState('')

  const beri = (pesan) => {
    setNotif(pesan)
    setTimeout(() => setNotif(''), 4000)
  }

  const semua = data ?? []

  const organisasi = [
    ...new Set(
      semua.map((b) => b.unit_pelaksana).filter(Boolean)
    ),
  ].sort()

  const hasil = semua.filter((b) => {
    const cocokCari = b.judul
      .toLowerCase()
      .includes(cari.trim().toLowerCase())

    const cocokUnit =
      !unit || b.unit_pelaksana === unit

    return cocokCari && cocokUnit
  })

  const edit = async (id) => {
    try {
      const awal = await ambilDetail(id)

      if (awal) {
        setForm({ awal })
      } else {
        beri('Data berita acara tidak ditemukan.')
      }
    } catch {
      beri('Gagal membuka data berita acara.')
    }
  }

  const konfirmasiHapus = async () => {
    setBusy(true)

    try {
      await hapusBerita(hapus.id)

      beri('Berita acara berhasil dihapus.')
      await muat()
    } catch (error) {
      beri(`Gagal menghapus: ${error.message}`)
    }

    setHapus(null)
    setBusy(false)
  }

  return (
    <div className="space-y-6">

      {/* Notifikasi */}
      {notif && (
        <div
          role="status"
          className="fixed bottom-4 right-4 z-[70] max-w-sm rounded-xl bg-maroon px-5 py-4 text-sm text-white shadow-xl"
        >
          {notif}
        </div>
      )}

      {form ? (
        <Formulir
          awal={form.awal}
          onBatal={() => setForm(null)}
          onSelesai={async (pesan) => {
            setForm(null)
            beri(pesan)
            await muat()
          }}
        />
      ) : (
        <>

          {/* Statistik */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-rose-50 p-3 text-2xl">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-maroon" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8" />
                 </svg>
                </div>

                <div>
                  <p className="text-sm text-stone-500">
                    Total Berita Acara
                  </p>

                  <p className="text-2xl font-bold text-maroon">
                    {semua.length}
                  </p>
                </div>
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-50 p-3 text-2xl">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-amber-700" aria-hidden="true">
                    <path d="m3 9 9-6 9 6M5 10v9M9 10v9M15 10v9M19 10v9M3 21h18M2 9h20" />
                  </svg>
                </div>

                <div>
                  <p className="text-sm text-stone-500">
                    Organisasi Terdaftar
                  </p>

                  <p className="text-2xl font-bold text-maroon">
                    {organisasi.length}
                  </p>
                </div>
              </div>
            </Card>
          </div>

         {/* Filter */}
        <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
            <h2 className="font-bold text-maroon">
                Daftar Arsip Berita Acara
            </h2>

            <p className="mt-1 text-sm text-stone-500">
                Cari, ubah, dan hapus data berita acara.
            </p>
            </div>

            <Button onClick={() => setForm({})}>
            + Tambah Berita Acara
            </Button>
        </div>
            <div className="grid gap-3 md:grid-cols-[1fr_250px]">
              <input
                className={inputCls}
                placeholder="Cari nama kegiatan..."
                value={cari}
                onChange={(e) => setCari(e.target.value)}
              />

              <select
                className={inputCls}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option value="">Semua organisasi</option>

                {organisasi.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </div>

            {/* Tabel */}
            {memuat ? (
              <p className="py-10 text-center text-stone-500">
                Memuat data...
              </p>
            ) : galat ? (
              <div className="py-10 text-center">
                <p className="mb-3 text-red-700">
                  Gagal memuat berita acara.
                </p>

                <Button onClick={muat}>
                  Coba Lagi
                </Button>
              </div>
            ) : !hasil.length ? (
              <div className="py-12 text-center text-stone-500">
                Belum ada data berita acara.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50 text-stone-600">
                      <th className="p-3">Foto</th>
                      <th className="p-3">Nama Kegiatan</th>
                      <th className="p-3">Organisasi</th>
                      <th className="p-3">Tanggal</th>
                      <th className="p-3 text-center">Aksi</th>
                    </tr>
                  </thead>

                  <tbody>
                    {hasil.map((b) => (
                      <tr
                        key={b.id}
                        className="border-b border-stone-100 hover:bg-stone-50"
                      >
                        <td className="p-3">
                          <img
                            src={urlFoto(b.foto_sampul)}
                            alt=""
                            className="h-14 w-20 rounded-lg object-cover"
                          />
                        </td>

                        <td className="max-w-56 p-3 font-semibold text-maroon">
                          {b.judul}
                        </td>

                        <td className="p-3 text-stone-600">
                          {namaUnit(b.unit_pelaksana)}
                        </td>

                        <td className="whitespace-nowrap p-3 text-stone-600">
                          {tanggal(b.tanggal_pelaksanaan)}
                        </td>

                        <td className="p-3">
                          <div className="flex justify-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => edit(b.id)}
                            >
                              Ubah
                            </Button>

                            <Button
                              size="sm"
                              className="!border-sand !bg-sand !text-maroon hover:!bg-gold"
                              onClick={() => setHapus(b)}
                            >
                              Hapus
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p className="mt-4 text-xs text-stone-500">
                  Menampilkan {hasil.length} dari {semua.length} berita acara.
                </p>
              </div>
            )}
          </Card>
        </>
      )}

      {/* Konfirmasi hapus */}
      {hapus && (
        <Konfirmasi
          judul="Hapus Berita Acara?"
          teks={`"${hapus.judul}" beserta dokumentasinya akan dihapus permanen.`}
          busy={busy}
          onOk={konfirmasiHapus}
          onBatal={() => setHapus(null)}
        />
      )}
    </div>
  )
}
