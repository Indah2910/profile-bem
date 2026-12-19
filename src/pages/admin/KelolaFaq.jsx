
import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field, { inputCls } from '../../components/ui/Field'
import Konfirmasi from '../../components/ui/Konfirmasi'
import useBeritaAcara from '../../hooks/useBeritaAcara'
import { supabase } from '../../lib/supabase'

const KOSONG = {
  kategori: '',
  pertanyaan: '',
  jawaban: '',
  kata_kunci: '',
  urutan: 0,
}

const ambilFaq = async () => {
  const { data, error } = await supabase
    .from('faq')
    .select('*')
    .order('urutan')
    .order('id')

  if (error) throw error
  return data
}

export default function KelolaFaq() {
  const { data, memuat, galat, muat } = useBeritaAcara(ambilFaq)

  const [f, setF] = useState(KOSONG)
  const [hapus, setHapus] = useState(null)
  const [pesan, setPesan] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (k) => (e) =>
    setF({ ...f, [k]: e.target.value })

  const jalankan = async (query, sukses) => {
    setBusy(true)

    const { error } = await query

    setBusy(false)

    if (error) {
      setPesan(`Gagal: ${error.message}`)
      return false
    }

    setPesan(sukses)
    muat()

    return true
  }

  const simpan = async (e) => {
    e.preventDefault()

    const { id, ...isi } = f

    const row = {
      ...isi,
      kategori: f.kategori.trim(),
      pertanyaan: f.pertanyaan.trim(),
      jawaban: f.jawaban.trim(),
      urutan: Number(f.urutan) || 0,
      kata_kunci: f.kata_kunci
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean),
    }

    const tabel = supabase.from('faq')

    const query = (
      id
        ? tabel.update(row).eq('id', id)
        : tabel.insert(row)
    ).select().single()

    if (await jalankan(query, 'FAQ berhasil disimpan.')) {
      setF(KOSONG)
    }
  }

  const edit = (x) => {
    setF({
      ...x,
      kata_kunci: (x.kata_kunci ?? []).join(', '),
    })

    setPesan('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <div className="space-y-6">

      {/* FORM FAQ */}
      <Card className="overflow-hidden !p-0">

        {/* Header */}
        <div className="relative overflow-hidden bg-maroon px-6 py-6 text-white sm:px-8">

          <div className="absolute -right-8 -top-10 h-36 w-36 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 right-20 h-36 w-36 rounded-full bg-white/5" />

          <div className="relative flex items-center gap-4">

            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-7 w-7"
              >
                <path d="M12 18h.01M9.09 9a3 3 0 0 1 5.82 1c0 2-3 3-3 5" />
                <circle cx="12" cy="12" r="10" />
              </svg>

            </div>

            <div>
              <h2 className="text-xl font-bold sm:text-2xl">
                {f.id ? 'Edit FAQ' : 'Tambah FAQ'}
              </h2>

              <p className="mt-1 text-sm text-white/75">
                Kelola informasi dan pertanyaan seputar BEM UHN.
              </p>
            </div>

          </div>
        </div>

        {/* Isi Form */}
        <form onSubmit={simpan} className="space-y-6 p-5 sm:p-8">

          {/* Informasi Pertanyaan */}
          <div className="flex items-center gap-3">

            <div className="grid h-9 w-9 place-items-center rounded-xl bg-sand text-maroon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <path d="M4 5h16M4 10h16M4 15h10M4 20h7" />
              </svg>

            </div>

            <div>
              <h3 className="font-semibold text-stone-800">
                Informasi FAQ
              </h3>

              <p className="text-xs text-stone-500">
                Isi pertanyaan dan jawaban yang ingin ditampilkan.
              </p>
            </div>

          </div>

          <div className="space-y-5">

            <Field label="Kategori">
              <input
                required
                minLength={2}
                maxLength={40}
                placeholder="Contoh: Kepengurusan"
                className={inputCls}
                value={f.kategori}
                onChange={set('kategori')}
              />
            </Field>

            <Field label="Pertanyaan">
              <input
                required
                minLength={5}
                maxLength={160}
                placeholder="Tuliskan pertanyaan yang sering diajukan..."
                className={inputCls}
                value={f.pertanyaan}
                onChange={set('pertanyaan')}
              />
            </Field>

            <Field label="Jawaban">
              <textarea
                required
                minLength={2}
                maxLength={2000}
                rows={6}
                placeholder="Tuliskan jawaban yang jelas, informatif, dan mudah dipahami..."
                className={`${inputCls} min-h-36 resize-y leading-relaxed`}
                value={f.jawaban}
                onChange={set('jawaban')}
              />
            </Field>

          </div>

          {/* Pengaturan */}
          <div className="border-t border-sand pt-6">

            <div className="mb-4 flex items-center gap-3">

              <div className="grid h-9 w-9 place-items-center rounded-xl bg-sand text-maroon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                  <circle cx="8" cy="7" r="2" fill="currentColor" />
                  <circle cx="16" cy="12" r="2" fill="currentColor" />
                  <circle cx="10" cy="17" r="2" fill="currentColor" />
                </svg>

              </div>

              <div>
                <h3 className="font-semibold text-stone-800">
                  Pengaturan
                </h3>

                <p className="text-xs text-stone-500">
                  Atur kata kunci pencarian dan urutan FAQ.
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <Field
                label="Kata kunci"
                hint="Pisahkan setiap kata dengan koma."
              >
                <input
                  placeholder="daftar, anggota, rekrutmen"
                  className={inputCls}
                  value={f.kata_kunci}
                  onChange={set('kata_kunci')}
                />
              </Field>

              <Field
                label="Urutan"
                hint="Angka kecil akan ditampilkan lebih dahulu."
              >
                <input
                  type="number"
                  className={inputCls}
                  value={f.urutan}
                  onChange={set('urutan')}
                />
              </Field>

            </div>

          </div>

          {/* Tombol */}
          <div className="flex flex-col-reverse gap-3 border-t border-sand pt-5 sm:flex-row sm:justify-end">

            {f.id && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setF(KOSONG)
                  setPesan('')
                }}
              >
                Batal Edit
              </Button>
            )}

            <Button
              type="submit"
              disabled={busy}
            >
              {busy
                ? 'Menyimpan...'
                : f.id
                  ? 'Simpan Perubahan'
                  : 'Simpan FAQ'}
            </Button>

          </div>

        </form>

      </Card>

      {/* Notifikasi */}
      {pesan && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-sand bg-sand/50 p-4 text-sm text-maroon"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>

          </span>

          {pesan}
        </div>
      )}

      {/* DAFTAR FAQ */}
      <div className="space-y-4">

        <div className="flex items-center gap-3">

          <div className="grid h-10 w-10 place-items-center rounded-xl bg-sand text-maroon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
            </svg>

          </div>

          <div>
            <h2 className="text-lg font-bold text-stone-800">
              Daftar FAQ
            </h2>

            <p className="text-sm text-stone-500">
              Pertanyaan dan jawaban yang tersimpan.
            </p>
          </div>

        </div>

        {memuat ? (
          <Card>
            <p className="animate-pulse text-sm text-stone-500">
              Memuat daftar FAQ...
            </p>
          </Card>
        ) : galat ? (
          <Card>
            <p className="text-sm text-red-700">
              Gagal memuat FAQ.
            </p>
          </Card>
        ) : data?.length ? (
          <div className="space-y-3">

            {data.map((x, i) => (
              <Card
                key={x.id}
                className="group flex flex-wrap items-start justify-between gap-4 transition-all duration-200 hover:border-maroon/20 hover:shadow-md"
              >

                <div className="flex min-w-0 flex-1 gap-4">

                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sand text-sm font-bold text-maroon">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  <div className="min-w-0 flex-1">

                    <span className="inline-block rounded-full bg-sand px-3 py-1 text-xs font-medium text-maroon">
                      {x.kategori}
                    </span>

                    <p className="mt-3 font-semibold leading-relaxed text-stone-800">
                      {x.pertanyaan}
                    </p>

                    <p className="mt-2 whitespace-pre-line break-words text-sm leading-relaxed text-stone-500">
                      {x.jawaban}
                    </p>

                    {x.kata_kunci?.length > 0 && (
                      <p className="mt-3 text-xs text-stone-400">
                        Kata kunci: {x.kata_kunci.join(', ')}
                      </p>
                    )}

                  </div>

                </div>

                <div className="flex shrink-0 gap-2">

                  <Button
                    variant="outline"
                    onClick={() => edit(x)}
                  >
                    Ubah
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setHapus(x)}
                  >
                    Hapus
                  </Button>

                </div>

              </Card>
            ))}

          </div>
        ) : (
          <Card>
            <div className="py-8 text-center">

              <p className="font-semibold text-stone-700">
                Belum ada FAQ
              </p>

              <p className="mt-1 text-sm text-stone-500">
                Tambahkan pertanyaan pertama melalui form di atas.
              </p>

            </div>
          </Card>
        )}

      </div>

      {/* Konfirmasi Hapus */}
      {hapus && (
        <Konfirmasi
          judul="Hapus FAQ?"
          teks={hapus.pertanyaan}
          busy={busy}
          onBatal={() => setHapus(null)}
          onOk={async () => {
            await jalankan(
              supabase
                .from('faq')
                .delete()
                .eq('id', hapus.id)
                .select()
                .single(),
              'FAQ dihapus.'
            )

            setHapus(null)
          }}
        />
      )}

    </div>
  )
}
