import { useEffect } from 'react'
import { linkPratinjau } from '../../utils/drive'

// Jendela pratinjau berkas Drive. Tutup dengan tombol, klik latar, atau tombol Esc.
export default function PratinjauDokumen({ dokumen, onTutup }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onTutup()
    window.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', esc)
      document.body.style.overflow = ''
    }
  }, [onTutup])

  return (
    <div onClick={onTutup} className="animate-page fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-label={dokumen.judul}
        className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-3 bg-maroon px-5 py-3 text-white">
          <p className="font-semibold">{dokumen.judul}</p>
          <button onClick={onTutup} className="rounded-lg px-3 py-1 text-sm transition-colors hover:bg-white/15">Tutup ✕</button>
        </div>
        <iframe title={dokumen.judul} src={linkPratinjau(dokumen.url)} className="w-full flex-1" />
      </div>
    </div>
  )
}
