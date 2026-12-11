import Avatar from '../common/Avatar'

const kecil = 'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors'

export default function BarisOrang({ nama, jabatan, foto, onUbah, onHapus }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="flex items-center gap-3">
        <Avatar nama={nama} foto={foto} size={48} />
        <div>
          <p className="font-medium">{nama}</p>
          {jabatan && <p className="text-xs text-stone-500">{jabatan}</p>}
        </div>
      </div>
      <div className="flex gap-2">
        <button className={`${kecil} border-maroon text-maroon hover:bg-maroon hover:text-white`} onClick={onUbah}>Ubah</button>
        {onHapus && <button className={`${kecil} border-red-300 text-red-700 hover:bg-red-50`} onClick={onHapus}>Hapus</button>}
      </div>
    </div>
  )
}
