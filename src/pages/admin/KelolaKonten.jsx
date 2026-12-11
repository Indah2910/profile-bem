import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import PesanKonfigurasi from '../../components/common/PesanKonfigurasi'
import EditorKabinet from '../../components/konten/EditorKabinet'
import EditorKontak from '../../components/konten/EditorKontak'
import EditorPengurus from '../../components/konten/EditorPengurus'
import EditorSlide from '../../components/konten/EditorSlide'
import Tabs from '../../components/ui/Tabs'

const TAB = [
  { id: 'slide', label: 'Slide Beranda' },
  { id: 'pengurus', label: 'Kepengurusan' },
  { id: 'kontak', label: 'Kontak' },
  { id: 'kabinet', label: 'Logo Kabinet' },
]

export default function KelolaKonten() {
  const [tab, setTab] = useState('slide')
  if (!supabase) return <PesanKonfigurasi />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-maroon sm:text-3xl">Kelola Konten</h1>
        <p className="text-sm text-stone-600">Ubah isi situs publik tanpa menyunting kode. Perubahan langsung tampil di web.</p>
      </div>
      <Tabs items={TAB} aktif={tab} onChange={setTab} />
      {tab === 'slide' && <EditorSlide />}
      {tab === 'pengurus' && <EditorPengurus />}
      {tab === 'kontak' && <EditorKontak />}
      {tab === 'kabinet' && <EditorKabinet />}
    </div>
  )
}
