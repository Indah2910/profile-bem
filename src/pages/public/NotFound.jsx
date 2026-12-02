import Button from '../../components/ui/Button'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-5xl text-maroon">404</h1>
      <p className="mb-6 mt-2 text-stone-600">Halaman tidak ditemukan.</p>
      <Button to="/">Kembali ke Beranda</Button>
    </div>
  )
}
