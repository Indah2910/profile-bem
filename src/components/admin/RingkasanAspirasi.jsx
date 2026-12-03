import { STATUS_ASPIRASI } from '../../data/aspirasi'

export default function RingkasanAspirasi({ daftar }) {
  const items = [['Total', daftar.length], ...STATUS_ASPIRASI.map((s) => [s, daftar.filter((a) => a.status === s).length])]
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      {items.map(([label, n], i) => (
        <div key={label} className={`rounded-2xl border p-4 ${i === 0 ? 'border-maroon bg-maroon text-white' : 'border-rose-100 bg-white'}`}>
          <p className={`text-3xl font-bold ${i === 0 ? '' : 'text-maroon'}`}>{n}</p>
          <p className={`text-sm ${i === 0 ? 'text-rose-100' : 'text-stone-600'}`}>{label}</p>
        </div>
      ))}
    </div>
  )
}
