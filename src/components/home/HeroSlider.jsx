import { useCallback, useEffect, useRef, useState } from 'react'
import useSlides from '../../hooks/useSlides'

const JEDA = 5500 // ms antar slide

export default function HeroSlider({ children }) {
  const { slides: SLIDES } = useSlides()
  const [i, setI] = useState(0)
  const [tahan, setTahan] = useState(false) // berhenti sementara saat disorot
  const awalSentuh = useRef(0)
  const n = SLIDES.length
  const ke = useCallback((x) => setI((x + n) % n), [n])

  // Jumlah slide bisa berubah setelah data dari database tiba.
  useEffect(() => { if (i >= n) setI(0) }, [i, n])

  // Putar otomatis. Timer diulang setiap slide berganti (termasuk saat diklik manual).
  useEffect(() => {
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (tahan || n < 2 || kurangiGerak) return
    const t = setTimeout(() => ke(i + 1), JEDA)
    return () => clearTimeout(t)
  }, [i, tahan, n, ke])

  const geser = (e) => {
    const d = e.changedTouches[0].clientX - awalSentuh.current
    if (Math.abs(d) > 50) ke(i + (d < 0 ? 1 : -1))
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Foto anggota BEM"
      className="relative h-[80vh] max-h-[780px] min-h-[480px] overflow-hidden bg-maroon-dark text-white"
      onMouseEnter={() => setTahan(true)}
      onMouseLeave={() => setTahan(false)}
      onFocus={() => setTahan(true)}
      onBlur={() => setTahan(false)}
      onTouchStart={(e) => { awalSentuh.current = e.touches[0].clientX }}
      onTouchEnd={geser}
    >
      {/* Slide: pergantian memudar, foto aktif membesar pelan (efek zoom) */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.id}
          aria-hidden={idx !== i}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === i ? 'opacity-100' : 'opacity-0'}`}
        >
          {s.src ? (
            <img
              src={s.src}
              alt={s.caption}
              className={`h-full w-full object-cover transition-transform ease-out ${
                idx === i ? 'scale-110 duration-[9000ms]' : 'scale-100 delay-1000 duration-0'
              }`}
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-maroon via-maroon-dark to-stone-900" />
          )}
        </div>
      ))}

      {/* Lapisan gelap maroon supaya tulisan tetap terbaca di atas foto apa pun */}
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark via-maroon-dark/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/70 via-transparent to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-end">
        <div className="mx-auto w-full max-w-6xl px-4 pb-24 sm:pb-28">{children(SLIDES[i] ?? SLIDES[0])}</div>
      </div>

      {n > 1 && (
        <>
          <button onClick={() => ke(i - 1)} aria-label="Foto sebelumnya"
            className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-xl backdrop-blur transition duration-300 hover:scale-110 hover:bg-maroon sm:grid">‹</button>
          <button onClick={() => ke(i + 1)} aria-label="Foto berikutnya"
            className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-black/30 text-xl backdrop-blur transition duration-300 hover:scale-110 hover:bg-maroon sm:grid">›</button>

          <div className="absolute bottom-14 right-4 z-20 flex items-center gap-2 sm:right-8">
            {SLIDES.map((s, idx) => (
              <button key={s.id} onClick={() => ke(idx)} aria-label={`Slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-500 ${idx === i ? 'w-8 bg-gold' : 'w-2.5 bg-white/50 hover:bg-white'}`} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
