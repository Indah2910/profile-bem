// Halaman sementara untuk rute yang dibuat di tahap berikutnya.
export default function Segera({ judul = 'Halaman' }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl text-maroon">{judul}</h1>
      <p className="mt-2 text-stone-600">Halaman ini dibuat di tahap berikutnya.</p>
    </div>
  )
}
