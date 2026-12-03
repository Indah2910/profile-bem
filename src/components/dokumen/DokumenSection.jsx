import { useState } from 'react'
import { DOKUMEN, FOLDER_DRIVE, KATEGORI } from '../../data/dokumen'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import SectionTitle from '../ui/SectionTitle'
import Tabs from '../ui/Tabs'
import KartuDokumen from './KartuDokumen'
import PratinjauDokumen from './PratinjauDokumen'

export default function DokumenSection() {
  const [tab, setTab] = useState('semua')
  const [aktif, setAktif] = useState(null)
  const daftar = DOKUMEN.filter((d) => tab === 'semua' || d.kategori === tab)
  const hitung = (id) => (id === 'semua' ? DOKUMEN.length : DOKUMEN.filter((d) => d.kategori === id).length)

  return (
    <section>
      <Reveal><SectionTitle>SOP dan Template</SectionTitle></Reveal>
      <Reveal>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-rose-100">
          <p className="max-w-2xl text-sm text-stone-600">
            Semua berkas disimpan di Google Drive BEM. Pakai template yang sama agar proposal dan LPJ lebih cepat dikoreksi.
            Untuk template Google Docs atau Sheets, pilih <b>Gunakan template</b> untuk menyalinnya ke Drive-mu.
          </p>
          {FOLDER_DRIVE && <Button href={FOLDER_DRIVE} variant="outline">Buka folder Google Drive</Button>}
        </div>
      </Reveal>

      <Tabs
        items={[{ id: 'semua', label: 'Semua' }, ...KATEGORI].map((k) => ({ id: k.id, label: `${k.label} (${hitung(k.id)})` }))}
        aktif={tab}
        onChange={setTab}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {daftar.map((d, i) => (
          <Reveal key={d.id} delay={(i % 3) * 100}><KartuDokumen d={d} onPratinjau={setAktif} /></Reveal>
        ))}
      </div>

      {aktif && <PratinjauDokumen dokumen={aktif} onTutup={() => setAktif(null)} />}
    </section>
  )
}
