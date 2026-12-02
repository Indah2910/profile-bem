import { rupiah, terlambat } from '../../utils/lpj'
import Reveal from '../ui/Reveal'

export default function RingkasanDana({ proposal }) {
  const cair = proposal.filter((p) => p.cair)
  const jumlah = (arr) => arr.reduce((a, p) => a + p.nominal, 0)
  const tepat = cair.filter((p) => p.lpj.diunggah && !terlambat(p)).length
  const telat = cair.filter(terlambat).length

  const items = [
    [rupiah(jumlah(cair)), 'Dana sudah cair', 'text-maroon'],
    [rupiah(jumlah(proposal.filter((p) => !p.cair))), 'Pengajuan dalam proses', 'text-amber-700'],
    [`${tepat} dari ${cair.length}`, 'LPJ tepat waktu', 'text-green-700'],
    [String(telat), 'LPJ terlambat atau melewati batas', 'text-red-700'],
  ]
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map(([nilai, label, warna], i) => (
        <Reveal key={label} delay={i * 80}>
          <div className="h-full rounded-2xl border border-rose-100 bg-white p-5 shadow-sm">
            <p className={`text-xl font-bold sm:text-2xl ${warna}`}>{nilai}</p>
            <p className="mt-1 text-sm text-stone-600">{label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
