import Button from '../ui/Button'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import KartuPengurus from './KartuPengurus'
import ProkerList from './ProkerList'

// Ketua divisi dan seluruh anggotanya tampil sejajar dengan kartu profil yang sama,
// diikuti tugas dan program kerja.
export default function DivisiJabatan({ data, aksi }) {
  const profil = [{ nama: data.nama, jabatan: data.jabatan, foto: data.foto }, ...(data.anggota ?? [])]

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {profil.map((p, i) => (
          <Reveal key={p.nama} delay={i * 100} className="h-full">
            <KartuPengurus {...p} size={84} />
          </Reveal>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Card className="flex flex-col">
          <h4 className="mb-3 text-lg">Tugas dan tanggung jawab</h4>
          <ul className="flex-1 list-disc space-y-1.5 pl-5 text-stone-700">
            {data.jobdesk.map((j) => <li key={j}>{j}</li>)}
          </ul>
          {aksi && <div className="mt-5"><Button to={aksi.to}>{aksi.label} →</Button></div>}
        </Card>
        <Card>
          <h4 className="mb-3 text-lg">Program kerja</h4>
          <ProkerList proker={data.proker} />
        </Card>
      </div>
    </div>
  )
}
