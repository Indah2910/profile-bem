import useDilihat from '../../hooks/useDilihat'
import { rupiah } from '../../utils/lpj'
import Card from '../ui/Card'

export default function DanaPerUnit({ proposal }) {
  const [ref, tampil] = useDilihat(0.3)
  const per = {}
  proposal.filter((p) => p.cair).forEach((p) => { per[p.unit] = (per[p.unit] ?? 0) + p.nominal })
  const baris = Object.entries(per).sort((a, b) => b[1] - a[1])
  const maks = Math.max(...baris.map(([, v]) => v), 1)

  return (
    <Card>
      <h3 className="mb-4 text-lg">Dana cair per unit</h3>
      <div ref={ref} className="space-y-3">
        {baris.map(([unit, nilai]) => (
          <div key={unit}>
            <div className="mb-1 flex justify-between text-sm"><span>{unit}</span><span className="font-semibold">{rupiah(nilai)}</span></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-sand">
              <div className="h-full rounded-full bg-maroon transition-[width] duration-1000 ease-out" style={{ width: tampil ? `${(nilai / maks) * 100}%` : '0%' }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
