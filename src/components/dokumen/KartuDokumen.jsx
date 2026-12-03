import { KATEGORI } from '../../data/dokumen'
import { LABEL_JENIS, jenisDrive, linkPratinjau, linkSalinan, linkUnduh } from '../../utils/drive'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Pill from '../ui/Pill'

const kecil = '!px-3 !py-1.5 !text-xs'

export default function KartuDokumen({ d, onPratinjau }) {
  const kategori = KATEGORI.find((k) => k.id === d.kategori)?.label
  const jenis = jenisDrive(d.url)
  const unduh = linkUnduh(d.url)
  const salinan = linkSalinan(d.url)

  return (
    <Card hover className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-lg bg-maroon px-2.5 py-1 text-xs font-semibold text-white">{kategori}</span>
        {jenis && <span className="text-xs text-stone-500">{LABEL_JENIS[jenis]}</span>}
      </div>
      <h3 className="mt-3 text-base">{d.judul}</h3>
      <p className="mt-1 flex-1 text-sm text-stone-600">{d.deskripsi}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {d.url ? (
          <>
            {salinan ? <Button href={salinan} className={kecil}>Gunakan template</Button> : <Button href={d.url} className={kecil}>Buka di Drive</Button>}
            {linkPratinjau(d.url) && <Button variant="outline" onClick={() => onPratinjau(d)} className={kecil}>Pratinjau</Button>}
            {unduh && <Button variant="outline" href={unduh} className={kecil}>Unduh</Button>}
            {salinan && <Button variant="outline" href={d.url} className={kecil}>Buka</Button>}
          </>
        ) : (
          <Pill>Segera tersedia</Pill>
        )}
      </div>
    </Card>
  )
}
