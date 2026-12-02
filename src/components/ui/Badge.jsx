const warna = {
  Selesai: 'bg-green-100 text-green-800',
  Berjalan: 'bg-amber-100 text-amber-800',
  Perencanaan: 'bg-rose-100 text-maroon',
}

export default function Badge({ status }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${warna[status] ?? 'bg-stone-100 text-stone-700'}`}>
      {status}
    </span>
  )
}
