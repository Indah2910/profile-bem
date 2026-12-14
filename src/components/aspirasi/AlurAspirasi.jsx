
const INFORMASI = [
  {
    judul: 'Ditinjau oleh Admin Aspirasi',
    teks: 'Setiap aspirasi yang masuk akan dibaca dan ditinjau oleh Admin Aspirasi BEM.',
    simbol: '◎',
  },
  {
    judul: 'Diteruskan kepada pihak terkait',
    teks: 'Aspirasi akan dikelompokkan dan diteruskan ke kementerian atau pihak yang berwenang.',
    simbol: '↗',
  },
  {
    judul: 'Mendapatkan tindak lanjut',
    teks: 'Aspirasi yang telah ditanggapi berpeluang ditampilkan di halaman ini tanpa identitas pengirim.',
    simbol: '✓',
  },
]

export default function AlurAspirasi() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-stone-900">
          Bagaimana aspirasi ditangani?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-stone-500">
          Setiap suara yang kamu sampaikan berarti. Berikut gambaran bagaimana
          BEM menindaklanjuti aspirasi mahasiswa.
        </p>
      </div>

      <div className="space-y-5">
        {INFORMASI.map((item) => (
          <div key={item.judul} className="flex gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-maroon/10 text-xl font-semibold text-maroon">
              {item.simbol}
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                {item.judul}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                {item.teks}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-7 rounded-xl bg-sand/70 p-4">
        <p className="text-sm leading-relaxed text-stone-700">
          <span className="font-semibold text-maroon">Suaramu penting.</span>{' '}
          Sampaikan ide, masukan, maupun keluhan dengan jelas agar dapat
          menjadi bahan evaluasi dan perbaikan kampus.
        </p>
      </div>
    </div>
  )
}
