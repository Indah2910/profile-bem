import { useEffect, useState } from 'react'
import { ambilLogo, hapusLogo, simpanLogo } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import UnggahFoto from './UnggahFoto'
import EditorKabinet from './EditorKabinet'

const JENIS = 'kabinet'

function KartuLogo({ lama, onUbah }) {
  const [file, setFile] = useState(null)
  const [busy, setBusy] = useState(false)
  const [pesan, setPesan] = useState('')

  const kustom = lama?.[JENIS]

  const jalankan = async (fn) => {
    setBusy(true)
    setPesan('')

    try {
      onUbah(await fn())
      setFile(null)
    } catch {
      setPesan('Gagal menyimpan logo. Silakan coba lagi.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-stone-900">
            Logo Kabinet
          </h3>
          <p className="mt-1 text-sm text-stone-500">
            Kelola identitas visual kabinet yang ditampilkan pada navbar
            dan halaman Logo Kabinet.
          </p>
        </div>

        {kustom && (
          <span className="shrink-0 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
            Logo aktif
          </span>
        )}
      </div>

      <div className="rounded-xl border border-stone-200 bg-stone-50 p-5">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          {kustom?.url ? (
            <>
              <div className="flex h-32 w-32 items-center justify-center rounded-xl border border-stone-200 bg-white p-3">
                <img
                  src={kustom.url}
                  alt="Logo kabinet saat ini"
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div>
                <p className="text-sm font-medium text-stone-800">
                  Logo kabinet saat ini
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  Logo yang tersimpan dan digunakan pada website.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex h-32 w-full max-w-xs flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-white px-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="mb-3 h-9 w-9 text-stone-400"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>

                <p className="text-sm font-medium text-stone-600">
                  Logo belum diunggah
                </p>
                <p className="mt-1 text-xs text-stone-400">
                  Unggah logo kabinet untuk menampilkan identitas visual.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-semibold text-stone-800">
            Unggah Logo Baru
          </h4>
          <p className="mt-1 text-xs text-stone-500">
            Gunakan gambar PNG transparan agar logo terlihat lebih optimal.
          </p>
        </div>

        <UnggahFoto
          label="Pilih file logo"
          url={kustom?.url}
          file={file}
          onPilih={setFile}
        />
      </div>

      {pesan && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesan}
        </div>
      )}

      <div className="flex flex-wrap gap-3 border-t border-stone-100 pt-4">
        <Button
          onClick={() => jalankan(() => simpanLogo(JENIS, file, lama))}
          disabled={busy || !file}
        >
          {busy ? 'Menyimpan...' : 'Simpan Logo'}
        </Button>

        {kustom && (
          <Button
            variant="outline"
            onClick={() => jalankan(() => hapusLogo(JENIS, lama))}
            disabled={busy}
          >
            {busy ? 'Memproses...' : 'Hapus Logo'}
          </Button>
        )}
      </div>
    </Card>
  )
}

export default function EditorLogo() {
  const [lama, setLama] = useState(undefined)

  useEffect(() => {
    ambilLogo()
      .then(setLama)
      .catch(() => setLama(null))
  }, [])

  if (lama === undefined) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-stone-500">Memuat pengaturan logo...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="max-w-xl">
        <KartuLogo lama={lama} onUbah={setLama} />
      </div>

      <EditorKabinet />
    </div>
  )
}