import Avatar from '../common/Avatar'
import Button from '../ui/Button'
import ProkerList from './ProkerList'

function Isi({ data, aksi }) {
  return (
    <div className="space-y-5">
      <div>
        <h4 className="mb-2 font-semibold">Tugas dan tanggung jawab</h4>
        <ul className="list-disc space-y-1 pl-5 text-sm text-stone-700">
          {data.jobdesk.map((j) => <li key={j}>{j}</li>)}
        </ul>
      </div>
      <div>
        <h4 className="mb-2 font-semibold">Program kerja</h4>
        <ProkerList proker={data.proker} />
      </div>
      {aksi && <Button to={aksi.to}>{aksi.label} →</Button>}
    </div>
  )
}

// utama = tampilan besar dua kolom (untuk Presiden Mahasiswa).
export default function KartuJabatan({ data, utama = false, aksi }) {
  if (utama) {
    return (
      <div className="grid overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-lg md:grid-cols-5">
        <div className="flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-maroon-dark to-maroon p-8 text-center text-white md:col-span-2">
          <Avatar nama={data.nama} foto={data.foto} size={128} />
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">{data.jabatan}</p>
          <h3 className="text-2xl">{data.nama}</h3>
          <p className="text-sm text-rose-100">{data.ringkas}</p>
        </div>
        <div className="p-6 md:col-span-3 md:p-8"><Isi data={data} aksi={aksi} /></div>
      </div>
    )
  }
  return (
    <div className="h-full rounded-3xl border border-rose-100 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg">
      <div className="mb-5 flex items-center gap-4">
        <Avatar nama={data.nama} foto={data.foto} size={72} />
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-maroon">{data.jabatan}</p>
          <h3 className="text-xl">{data.nama}</h3>
          <p className="text-sm text-stone-600">{data.ringkas}</p>
        </div>
      </div>
      <Isi data={data} aksi={aksi} />
    </div>
  )
}
