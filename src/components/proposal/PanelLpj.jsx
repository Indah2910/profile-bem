import { BATAS_LPJ_HARI } from '../../data/proposal'
import { batasLpj, infoLpj, sisaHari, terlambat, tgl } from '../../utils/lpj'
import Pill from '../ui/Pill'

const WARNA_BAR = { ok: 'bg-green-600', wip: 'bg-amber-500', bad: 'bg-red-500', mu: 'bg-stone-300' }

export default function PanelLpj({ p }) {
  const info = infoLpj(p)
  const terpakai = Math.min(Math.max(BATAS_LPJ_HARI - sisaHari(p.cair), 0), BATAS_LPJ_HARI)
  const persen = p.lpj.status === 'belum' ? (terpakai / BATAS_LPJ_HARI) * 100 : 100

  return (
    <div className="rounded-xl bg-cream p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold">Laporan Pertanggungjawaban (LPJ)</p>
        <Pill nada={info.nada}>{info.label}</Pill>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-sand">
        <div className={`h-full rounded-full transition-all duration-1000 ${WARNA_BAR[info.nada]}`} style={{ width: `${persen}%` }} />
      </div>
      <p className="mt-2 text-xs text-stone-600">
        Batas unggah {tgl(batasLpj(p.cair))} ({BATAS_LPJ_HARI} hari setelah dana cair)
        {p.lpj.diunggah && ` · diunggah ${tgl(p.lpj.diunggah)} (${terlambat(p) ? 'terlambat' : 'tepat waktu'})`}
      </p>
    </div>
  )
}
