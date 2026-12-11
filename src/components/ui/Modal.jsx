import { useEffect } from 'react'

// Jendela dialog. Tombol Esc hanya menutup dialog paling atas (tidak ikut menutup panel di belakangnya).
export default function Modal({ judul, onTutup, children, lebar = 'max-w-lg' }) {
  useEffect(() => {
    const esc = (e) => {
      if (e.key !== 'Escape') return
      e.stopImmediatePropagation()
      onTutup()
    }
    window.addEventListener('keydown', esc, true)
    return () => window.removeEventListener('keydown', esc, true)
  }, [onTutup])

  return (
    <div onClick={onTutup} className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm">
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-label={judul}
        className={`animate-page w-full ${lebar} rounded-2xl bg-white shadow-2xl`}>
        <div className="flex items-center justify-between border-b border-rose-100 px-5 py-3">
          <h3 className="text-lg">{judul}</h3>
          <button onClick={onTutup} aria-label="Tutup" className="rounded-lg px-2 py-1 text-stone-500 transition-colors hover:bg-cream">✕</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
