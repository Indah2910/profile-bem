
import { useState } from 'react'
import { simpanRingkas } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'
import BarisOrang from './BarisOrang'

export default function PanelProfil({
  grup,
  jabatan,
  labelRingkas,
  kepala,
  ringkasAwal,
  onKepala,
  onSelesai
}) {
  const [ringkas, setRingkas] = useState(ringkasAwal ?? '')
  const [pesan, setPesan] = useState('')
  const [ok, setOk] = useState(false)
  const [busy, setBusy] = useState(false)

  const simpan = async () => {
    if (ringkas.trim().length < 10) {
      return setPesan(`${labelRingkas} minimal 10 karakter.`)
    }

    setPesan('')
    setBusy(true)

    try {
      await simpanRingkas(grup, ringkas.trim())
      setOk(true)
      await onSelesai()
    } catch {
      setPesan('Gagal menyimpan. Coba lagi.')
    }

    setBusy(false)
  }

  return (
    <Card className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-maroon/60">
            Informasi Kepengurusan
          </p>
          <h3 className="text-xl font-bold text-stone-800">
            Profil {jabatan}
          </h3>
          <p className="mt-1 text-sm text-stone-500">
            Kelola identitas dan ringkasan jabatan.
          </p>
        </div>

        <span className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-maroon">
          Profil
        </span>
      </div>

      {/* Data pimpinan */}
      <div className="rounded-2xl border border-rose-100 bg-[#fcfaf8] p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-stone-700">
            Data Pimpinan
          </h4>

          {kepala && (
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
              Terisi
            </span>
          )}
        </div>

        {kepala ? (
          <div className="min-w-0">
            <BarisOrang
              nama={kepala.nama}
              jabatan={jabatan}
              foto={kepala.foto_url}
              onUbah={() => onKepala(kepala)}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-rose-200 bg-white px-4 py-7 text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-xl text-maroon">
              +
            </div>

            <p className="font-semibold text-stone-700">
              Data pimpinan belum diisi
            </p>

            <p className="mb-4 mt-1 text-sm text-stone-500">
              Isi nama dan foto {jabatan} untuk ditampilkan pada halaman Struktur.
            </p>

            <Button onClick={() => onKepala(null)}>
              Isi Data Pimpinan
            </Button>
          </div>
        )}
      </div>

      {/* Ringkasan */}
      <div className="space-y-3">
        <div>
          <h4 className="font-semibold text-stone-800">
            {labelRingkas}
          </h4>
          <p className="mt-1 text-xs text-stone-500">
            Tuliskan gambaran singkat mengenai jabatan ini.
          </p>
        </div>

        <Field>
          <textarea
            className={`${inputCls} min-h-28 resize-y leading-relaxed`}
            maxLength={400}
            value={ringkas}
            onChange={(e) => {
              setOk(false)
              setPesan('')
              setRingkas(e.target.value)
            }}
            placeholder={`Masukkan ${labelRingkas.toLowerCase()}...`}
          />
        </Field>

        <div className="flex justify-end">
          <span className="text-xs text-stone-400">
            {ringkas.length}/400 karakter
          </span>
        </div>
      </div>

      {/* Notifikasi */}
      {pesan && (
        <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {pesan}
        </p>
      )}

      {ok && (
        <p className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-700">
          Ringkasan berhasil disimpan.
        </p>
      )}

      {/* Tombol simpan */}
      <div className="flex justify-end border-t border-rose-100 pt-4">
        <Button onClick={simpan} disabled={busy}>
          {busy ? 'Menyimpan...' : 'Simpan Ringkasan'}
        </Button>
      </div>
    </Card>
  )
}
