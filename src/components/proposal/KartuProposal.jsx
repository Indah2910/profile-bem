import { LANGKAH } from '../../data/proposal'
import { rupiah, tgl } from '../../utils/lpj'
import Card from '../ui/Card'
import Pill from '../ui/Pill'
import PanelLpj from './PanelLpj'
import Stepper from './Stepper'

export default function KartuProposal({ p }) {
  const cair = Boolean(p.cair)
  const tahap = LANGKAH[p.langkah]
  const status = cair
    ? { teks: 'Dana cair', nada: 'ok' }
    : p.revisi ? { teks: 'Perlu revisi', nada: 'bad' } : { teks: tahap.judul, nada: 'wip' }

  return (
    <Card hover className="h-full space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-stone-500">{p.id} · {p.unit}</p>
          <h3 className="text-lg">{p.judul}</h3>
          <p className="text-sm text-stone-600">Pengajuan {rupiah(p.nominal)}</p>
        </div>
        <Pill nada={status.nada}>{status.teks}</Pill>
      </div>

      <Stepper aktif={p.langkah} selesai={cair} ringkas />

      <p className="text-sm text-stone-600">
        {cair ? `Dana dicairkan ${tgl(p.cair)}` : `Tahap ${p.langkah + 1} dari ${LANGKAH.length}: ${tahap.judul} (${tahap.pic})`}
        {' · '}diperbarui {tgl(p.diperbarui)}
      </p>

      {p.revisi && !cair && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">Catatan koreksi: {p.catatan}</p>
      )}
      {cair && <PanelLpj p={p} />}
    </Card>
  )
}
