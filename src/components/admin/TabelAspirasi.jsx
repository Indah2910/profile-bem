
import { NADA_STATUS } from '../../data/aspirasi'
import { tgl } from '../../utils/tanggal'
import Pill from '../ui/Pill'

export default function TabelAspirasi({ daftar, onBuka }) {
  if (!daftar.length) {
    return (
      <div className="rounded-xl border border-[#eadfce] bg-white py-12 text-center">
        <p className="font-medium text-stone-700">
          Tidak ada aspirasi ditemukan.
        </p>
        <p className="mt-1 text-sm text-stone-500">
          Coba ubah pencarian atau filter.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#eadfce] bg-white">
      <table className="w-full text-sm">
        <thead className="bg-[#faf7f1]">
          <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
            {['Tanggal', 'Kategori', 'Aspirasi', 'Pengirim', 'Status', ''].map(h => (
              <th key={h} className="whitespace-nowrap px-4 py-4 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[#f0e9df]">
          {daftar.map(a => (
            <tr
              key={a.id}
              onClick={() => onBuka(a)}
              className="cursor-pointer transition hover:bg-[#fcf8f5]"
            >
              <td className="whitespace-nowrap px-4 py-4 text-stone-600">
                {tgl(a.created_at)}
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-stone-600">
                {a.kategori}
              </td>

              <td className="max-w-xs px-4 py-4">
                <p className="truncate font-semibold text-stone-800">
                  {a.judul}
                </p>
                <p className="mt-1 truncate text-xs text-stone-500">
                  {a.isi}
                </p>
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-stone-600">
                {a.anon ? 'Anonim' : a.nama}
              </td>

              <td className="whitespace-nowrap px-4 py-4">
                <Pill nada={NADA_STATUS[a.status]}>
                  {a.status}
                </Pill>
              </td>

              <td className="whitespace-nowrap px-4 py-4 text-right">
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation()
                    onBuka(a)
                  }}
                  className="font-semibold text-maroon hover:underline"
                >
                  Buka →
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="divide-y divide-[#f0e9df] md:hidden">
        {daftar.map(a => (
          <button
            key={a.id}
            onClick={() => onBuka(a)}
            className="w-full p-4 text-left hover:bg-[#fcf8f5]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-stone-800">
                {a.judul}
              </span>
              <Pill nada={NADA_STATUS[a.status]}>{a.status}</Pill>
            </div>
            <p className="mt-1 text-xs text-stone-500">
              {tgl(a.created_at)} · {a.kategori}
            </p>
            <p className="mt-2 text-sm text-stone-600">
              {a.anon ? 'Anonim' : a.nama}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
