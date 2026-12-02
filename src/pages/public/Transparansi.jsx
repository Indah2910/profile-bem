import { PROPOSAL } from '../../data/proposal'
import { PIMPINAN } from '../../data/struktur'
import Reveal from '../../components/ui/Reveal'
import RingkasanDana from '../../components/transparasi/RingkasanDana'
import DanaPerUnit from '../../components/transparasi/DanaPerUnit'
import TabelPencairan from '../../components/transparasi/TabelPencairan'

export default function Transparansi() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <div>
        <h1 className="text-3xl font-bold text-maroon sm:text-4xl">Transparansi Dana</h1>
        <p className="mt-1 text-stone-600">
          Dikelola oleh Bendahara ({PIMPINAN.bendahara.nama}). Semua angka dihitung otomatis dari data proposal yang sudah cair.
        </p>
      </div>
      <RingkasanDana proposal={PROPOSAL} />
      <Reveal><DanaPerUnit proposal={PROPOSAL} /></Reveal>
      <Reveal><TabelPencairan proposal={PROPOSAL} /></Reveal>
      <p className="text-xs text-stone-500">Data contoh. Pada versi akhir, Bendahara memperbarui data lewat dashboard keuangan.</p>
    </div>
  )
}
