import Avatar from '../common/Avatar'

// Kartu besar dua kolom untuk Presiden dan Wakil Presiden Mahasiswa (tanpa proker).
// balik = panel profil di sisi kanan.
export default function KartuJabatan({ data, balik = false }) {
  return (
    <div className="grid overflow-hidden rounded-3xl border border-rose-100 bg-white shadow-lg md:grid-cols-5">
      <div className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-maroon-dark to-maroon p-8 text-center text-white md:col-span-2 ${balik ? 'md:order-2' : ''}`}>
        <Avatar nama={data.nama} foto={data.foto} size={128} />
        <p className="text-xs font-semibold uppercase tracking-widest text-gold">{data.jabatan}</p>
        <h3 className="text-2xl">{data.nama}</h3>
        <p className="text-sm text-rose-100">{data.ringkas}</p>
      </div>
      <div className={`flex flex-col justify-center p-6 md:col-span-3 md:p-8 ${balik ? 'md:order-1' : ''}`}>
        <h4 className="mb-3 text-lg">Tugas dan tanggung jawab</h4>
        <ul className="space-y-2.5">
          {data.jobdesk.map((j) => (
            <li key={j} className="flex gap-3 text-stone-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon" />{j}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
