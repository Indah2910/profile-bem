import KartuPengurus from './KartuPengurus'

export default function AnggotaGrid({ menteri, anggota }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <KartuPengurus {...menteri} jabatan="Menteri" />
      {anggota.map((a) => <KartuPengurus key={a.nama} {...a} jabatan="Anggota" />)}
    </div>
  )
}
