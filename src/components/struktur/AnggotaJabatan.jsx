import Avatar from '../common/Avatar'

export default function AnggotaJabatan({ anggota }) {
  return (
    <div>
      <h4 className="mb-2 font-semibold">Anggota</h4>
      <ul className="grid gap-3 sm:grid-cols-2">
        {anggota.map((a) => (
          <li key={a.nama} className="flex items-center gap-3 rounded-xl bg-cream p-3 transition duration-300 hover:bg-sand/60">
            <Avatar nama={a.nama} foto={a.foto} size={44} />
            <div>
              <p className="text-sm font-semibold leading-tight">{a.nama}</p>
              <p className="text-xs text-stone-500">{a.jabatan}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
