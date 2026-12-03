import AlurAspirasi from '../../components/aspirasi/AlurAspirasi'
import AspirasiTerjawab from '../../components/aspirasi/AspirasiTerjawab'
import FormAspirasi from '../../components/aspirasi/FormAspirasi'
import Card from '../../components/ui/Card'

export default function Aspirasi() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-maroon sm:text-4xl">Sampaikan Aspirasi</h1>
      <p className="mb-8 mt-1 max-w-2xl text-stone-600">
        Punya ide, masukan, atau keluhan tentang kampus? BEM siap mendengar dan menindaklanjutinya.
      </p>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3"><FormAspirasi /></div>
        <div className="space-y-5 lg:col-span-2">
          <Card><h3 className="mb-4 text-lg">Apa yang terjadi setelah kamu kirim?</h3><AlurAspirasi /></Card>
          <div className="rounded-2xl bg-gradient-to-br from-maroon-dark to-maroon p-5 text-white">
            <h3 className="text-lg">Privasimu terjaga</h3>
            <p className="mt-1 text-sm text-rose-100">
              Pilih mode anonim dan identitasmu tidak disimpan. Jika tidak anonim, nama dan kontak hanya terlihat oleh Admin Aspirasi.
            </p>
          </div>
        </div>
      </div>

      <AspirasiTerjawab />
    </div>
  )
}
