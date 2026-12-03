const LANGKAH = [
  ['Kamu kirim', 'Tulis aspirasi, boleh anonim.'],
  ['Dibaca admin', 'Admin Aspirasi meninjau dan mengelompokkannya.'],
  ['Ditindaklanjuti', 'Diteruskan ke kementerian atau pihak terkait.'],
  ['Selesai', 'Ditanggapi, dan bisa tampil di halaman ini tanpa identitas.'],
]

export default function AlurAspirasi() {
  return (
    <ol className="space-y-4">
      {LANGKAH.map(([judul, teks], i) => (
        <li key={judul} className="flex gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-maroon text-sm font-semibold text-white">{i + 1}</span>
          <div>
            <p className="font-semibold">{judul}</p>
            <p className="text-sm text-stone-600">{teks}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
