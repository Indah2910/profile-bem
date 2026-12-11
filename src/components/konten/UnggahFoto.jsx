import { useEffect, useRef, useState } from 'react'
import { periksaFile } from '../../utils/gambar'

// Memilih foto dengan pratinjau. url = foto saat ini, file = foto baru yang dipilih (belum diunggah).
export default function UnggahFoto({ url, file, onPilih, bulat = false, label = 'Foto' }) {
  const input = useRef(null)
  const [galat, setGalat] = useState('')
  const [pratinjau, setPratinjau] = useState(null)

  useEffect(() => {
    if (!file) { setPratinjau(null); return }
    const u = URL.createObjectURL(file)
    setPratinjau(u)
    return () => URL.revokeObjectURL(u)
  }, [file])

  const pilih = (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    const g = periksaFile(f)
    setGalat(g)
    if (!g) onPilih(f)
  }
  const tampil = pratinjau ?? url

  return (
    <div>
      <span className="mb-1 block text-sm font-medium">{label}</span>
      <div className="flex items-center gap-4">
        <div className={`grid h-24 w-24 shrink-0 place-items-center overflow-hidden bg-sand text-xs text-maroon/60 ${bulat ? 'rounded-full' : 'rounded-xl'}`}>
          {tampil ? <img src={tampil} alt="" className="h-full w-full object-cover" /> : 'Belum ada'}
        </div>
        <div className="space-y-2">
          <div>
            <button type="button" onClick={() => input.current.click()}
              className="rounded-lg border border-maroon px-3 py-1.5 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white">
              {tampil ? 'Ganti foto' : 'Pilih foto'}
            </button>
            {file && <button type="button" onClick={() => onPilih(null)} className="ml-3 text-xs text-stone-500 underline">Batalkan</button>}
          </div>
          <p className="text-xs text-stone-500">JPG, PNG, atau WebP. Otomatis dikecilkan.</p>
          {galat && <p className="text-xs text-red-600">{galat}</p>}
        </div>
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={pilih} />
    </div>
  )
}
