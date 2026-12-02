import { infoLpj, rupiah, tgl } from '../../utils/lpj'
import Card from '../ui/Card'
import Pill from '../ui/Pill'

export default function TabelPencairan({ proposal }) {
  const baris = proposal.filter((p) => p.cair).sort((a, b) => new Date(b.cair) - new Date(a.cair))
  return (
    <Card className="!p-0">
      <h3 className="px-5 pt-5 text-lg">Rincian pencairan dana</h3>
      <div className="overflow-x-auto p-2">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
              {['Tanggal cair', 'Kegiatan', 'Unit', 'Nominal', 'Status LPJ'].map((h) => <th key={h} className="px-3 py-2">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {baris.map((p) => {
              const info = infoLpj(p)
              return (
                <tr key={p.id} className="border-t border-rose-100 transition-colors hover:bg-cream">
                  <td className="whitespace-nowrap px-3 py-3">{tgl(p.cair)}</td>
                  <td className="px-3 py-3 font-medium">{p.judul}</td>
                  <td className="px-3 py-3">{p.unit}</td>
                  <td className="whitespace-nowrap px-3 py-3">{rupiah(p.nominal)}</td>
                  <td className="px-3 py-3"><Pill nada={info.nada}>{info.label}</Pill></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
