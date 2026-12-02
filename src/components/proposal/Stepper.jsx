import { LANGKAH } from '../../data/proposal'

// aktif = indeks tahap berjalan, selesai = semua tahap tuntas, ringkas = hanya lingkaran (untuk kartu).
export default function Stepper({ aktif = -1, selesai = false, ringkas = false }) {
  const n = LANGKAH.length
  return (
    <ol className={ringkas ? 'grid grid-cols-7 gap-1' : 'grid gap-4 md:grid-cols-7'}>
      {LANGKAH.map((l, i) => {
        const lewat = selesai || i < aktif
        const kini = !selesai && i === aktif
        return (
          <li key={l.kunci} className={`relative flex gap-3 ${ringkas ? 'flex-col items-center' : 'md:flex-col md:items-center md:text-center'}`}>
            {i < n - 1 && (
              <span aria-hidden className={`absolute z-0 ${lewat ? 'bg-maroon' : 'bg-sand'} ${
                ringkas
                  ? 'left-1/2 top-3.5 h-0.5 w-[calc(100%+0.25rem)]'
                  : 'bottom-[-1rem] left-4 top-8 w-0.5 md:bottom-auto md:left-1/2 md:top-4 md:h-0.5 md:w-[calc(100%+1rem)]'
              }`} />
            )}
            <span className={`relative z-10 grid shrink-0 place-items-center rounded-full font-semibold transition-colors duration-500 ${ringkas ? 'h-7 w-7 text-xs' : 'h-8 w-8 text-sm'} ${
              lewat ? 'bg-maroon text-white'
                : kini ? 'border-2 border-maroon bg-white text-maroon ring-4 ring-maroon/15'
                : 'bg-sand text-maroon/60'
            }`}>
              {lewat ? '✓' : i + 1}
            </span>
            {!ringkas && (
              <div className="pb-1">
                <p className={`text-sm font-semibold ${kini ? 'text-maroon' : ''}`}>{l.judul}</p>
                <p className="text-xs text-stone-500">{l.deskripsi}</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-maroon/70">{l.pic}</p>
              </div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
