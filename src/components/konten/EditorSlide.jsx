import { useCallback, useEffect, useState } from 'react'
import { ambilSlide, hapusSlide, tambahSlide, ubahCaptionSlide, urutkanSlide } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import { inputCls } from '../ui/Field'
import Konfirmasi from '../ui/Konfirmasi'
import UnggahFoto from './UnggahFoto'

const kecil = 'rounded-lg border border-rose-200 px-2.5 py-1 text-xs transition-colors hover:bg-cream disabled:opacity-30'

export default function EditorSlide() {
  const [daftar, setDaftar] = useState([])
  const [galat, setGalat] = useState('')
  const [file, setFile] = useState(null)
  const [caption, setCaption] = useState('')
  const [busy, setBusy] = useState(false)
  const [hapus, setHapus] = useState(null)

  const muat = useCallback(async () => {
    try { setDaftar(await ambilSlide()); setGalat('') }
    catch { setGalat('Data gagal dimuat. Pastikan migrasi-tahap-9.sql sudah dijalankan.') }
  }, [])
  useEffect(() => { muat() }, [muat])

  const tambah = async () => {
    if (!file) return setGalat('Pilih foto dulu.')
    setBusy(true)
    setGalat('')
    try { await tambahSlide(file, caption.trim(), daftar.length); setFile(null); setCaption(''); await muat() }
    catch { setGalat('Foto gagal diunggah. Periksa koneksi, lalu coba lagi.') }
    setBusy(false)
  }

  const geser = async (i, arah) => {
    const b = [...daftar]
    const j = i + arah
    if (j < 0 || j >= b.length) return
    ;[b[i], b[j]] = [b[j], b[i]]
    setDaftar(b)
    try { await urutkanSlide(b) } catch { setGalat('Urutan gagal disimpan.'); muat() }
  }

  const simpanCaption = async (row, teks) => {
    if (teks.trim() === (row.caption ?? '')) return
    try { await ubahCaptionSlide(row.id, teks.trim()) } catch { setGalat('Keterangan gagal disimpan.') }
  }

  const konfirmHapus = async () => {
    setBusy(true)
    try { await hapusSlide(hapus); setHapus(null); await muat() }
    catch { setGalat('Foto gagal dihapus.'); setHapus(null) }
    setBusy(false)
  }

  return (
    <div className="space-y-5">
      {galat && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-800">{galat}</p>}

      <Card className="space-y-4">
        <h3 className="text-lg">Tambah foto slide</h3>
        <UnggahFoto label="Foto (disarankan landscape, lebar minimal 1600 px)" file={file} onPilih={setFile} />
        <input className={inputCls} maxLength={120} placeholder="Keterangan di bawah judul (opsional), contoh: Kementerian Sosial" value={caption} onChange={(e) => setCaption(e.target.value)} />
        <Button onClick={tambah} disabled={busy || !file}>{busy ? 'Mengunggah...' : 'Unggah foto'}</Button>
      </Card>

      {daftar.length === 0 ? (
        <p className="rounded-xl bg-white p-5 text-sm text-stone-600 ring-1 ring-rose-100">
          Belum ada foto di database. Selama kosong, Beranda memakai foto dari folder <code>src/assets/hero</code> atau tampilan contoh.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {daftar.map((s, i) => (
            <Card key={s.id} className="space-y-3 !p-3">
              <img src={s.foto_url} alt={s.caption ?? ''} className="aspect-video w-full rounded-xl object-cover" />
              <input className={inputCls} maxLength={120} defaultValue={s.caption ?? ''} placeholder="Keterangan" onBlur={(e) => simpanCaption(s, e.target.value)} />
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <button className={kecil} onClick={() => geser(i, -1)} disabled={i === 0} aria-label="Geser ke depan">◀</button>
                  <button className={kecil} onClick={() => geser(i, 1)} disabled={i === daftar.length - 1} aria-label="Geser ke belakang">▶</button>
                </div>
                <button onClick={() => setHapus(s)} className="rounded-lg border border-red-300 px-3 py-1 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50">Hapus</button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {hapus && <Konfirmasi judul="Hapus foto slide?" busy={busy} onBatal={() => setHapus(null)} onOk={konfirmHapus} teks="Foto ini akan dihapus permanen dari slide Beranda." />}
    </div>
  )
}
