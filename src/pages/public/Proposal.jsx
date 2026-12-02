import { useState } from 'react'
import { PROPOSAL } from '../../data/proposal'
import Reveal from '../../components/ui/Reveal'
import SectionTitle from '../../components/ui/SectionTitle'
import Tabs from '../../components/ui/Tabs'
import AlurProposal from '../../components/proposal/AlurProposal'
import KartuProposal from '../../components/proposal/KartuProposal'

const FILTER = {
  semua: () => true,
  proses: (p) => !p.cair,
  cair: (p) => Boolean(p.cair),
  lpj: (p) => p.cair && p.lpj.status === 'belum',
}
const NAMA_TAB = { semua: 'Semua', proses: 'Dalam proses', cair: 'Dana cair', lpj: 'LPJ perlu diunggah' }

export default function Proposal() {
  const [tab, setTab] = useState('semua')
  const [q, setQ] = useState('')

  const daftar = PROPOSAL.filter(FILTER[tab]).filter((p) =>
    `${p.id} ${p.judul} ${p.unit}`.toLowerCase().includes(q.trim().toLowerCase())
  )

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-10">
      <div>
        <h1 className="text-3xl font-bold text-maroon sm:text-4xl">Proposal dan LPJ</h1>
        <p className="mt-1 text-stone-600">Pantau perjalanan proposal setiap unit, dari diunggah sampai dana cair, lalu kewajiban LPJ-nya.</p>
      </div>

      <AlurProposal />

      <section>
        <Reveal><SectionTitle>Pantau Proposal Unit</SectionTitle></Reveal>
        <input
          value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama unit atau kegiatan..."
          className="mb-4 w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/20 sm:max-w-sm"
        />
        <Tabs
          items={Object.keys(FILTER).map((k) => ({ id: k, label: `${NAMA_TAB[k]} (${PROPOSAL.filter(FILTER[k]).length})` }))}
          aktif={tab}
          onChange={setTab}
        />
        {daftar.length === 0 && <p className="py-10 text-center text-stone-500">Tidak ada proposal yang cocok.</p>}
        <div className="grid gap-5 lg:grid-cols-2">
          {daftar.map((p, i) => (
            <Reveal key={p.id} delay={(i % 2) * 100}><KartuProposal p={p} /></Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-stone-500">Data contoh. Pengunggahan proposal dan LPJ oleh unit akan tersedia setelah sistem akun unit dan database dipasang.</p>
      </section>
    </div>
  )
}
