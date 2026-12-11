import { useEffect, useState } from 'react'
import useStruktur from '../../hooks/useStruktur'
import useDilihat from '../../hooks/useDilihat'

// Angka naik dari 0 ke target saat strip masuk layar.
function Angka({ target, aktif }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!aktif) return
    const durasi = 1400
    const mulai = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - mulai) / durasi, 1)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [aktif, target])
  return <>{n}</>
}

export default function Statistik() {
  const [ref, dilihat] = useDilihat(0.3)
  const { pimpinan: PIMPINAN, kementerian: KEMENTERIAN } = useStruktur()

  // Semua angka dihitung dari data struktur, jadi otomatis ikut berubah.
  const jabatan = Object.values(PIMPINAN)
  const stafJabatan = jabatan.reduce((a, j) => a + (j.anggota?.length ?? 0), 0)
  const pengurus = jabatan.length + stafJabatan + KEMENTERIAN.reduce((a, k) => a + 1 + k.anggota.length, 0)
  const semuaProker = [...jabatan.flatMap((j) => j.proker ?? []), ...KEMENTERIAN.flatMap((k) => k.proker)]
  const selesai = semuaProker.filter((p) => p.status === 'Selesai').length
  const items = [
    [KEMENTERIAN.length, 'Kementerian'],
    [pengurus, 'Pengurus'],
    [semuaProker.length, 'Program Kerja'],
    [selesai, 'Proker Selesai'],
  ]

  return (
    <section ref={ref} className="relative z-10 mx-auto -mt-9 max-w-6xl px-4">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-rose-100 shadow-xl md:grid-cols-4">
        {items.map(([angka, label]) => (
          <div key={label} className="bg-white p-5 text-center">
            <p className="text-3xl font-bold text-maroon sm:text-4xl"><Angka target={angka} aktif={dilihat} /></p>
            <p className="text-sm text-stone-600">{label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
