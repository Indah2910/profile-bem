import Card from '../ui/Card'
import AnggotaGrid from './AnggotaGrid'
import ProkerList from './ProkerList'

export default function KementerianDetail({ k }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-2xl text-maroon">{k.nama}</h3>
        <p className="mt-1 text-stone-600">{k.deskripsi}</p>
      </div>

      <Card>
        <h4 className="mb-3 font-serif text-lg font-bold">Anggota</h4>
        <AnggotaGrid menteri={k.menteri} anggota={k.anggota} />
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h4 className="mb-3 font-serif text-lg font-bold">Jobdesk</h4>
          <ul className="list-disc space-y-1 pl-5 text-stone-700">
            {k.jobdesk.map((j) => <li key={j}>{j}</li>)}
          </ul>
        </Card>
        <Card>
          <h4 className="mb-3 font-serif text-lg font-bold">Program Kerja</h4>
          <ProkerList proker={k.proker} />
        </Card>
      </div>
    </div>
  )
}
