import { useState } from 'react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Field, { inputCls } from '../../components/ui/Field'
import Konfirmasi from '../../components/ui/Konfirmasi'
import useBeritaAcara from '../../hooks/useBeritaAcara'
import { supabase } from '../../lib/supabase'

const KOSONG = { kategori: '', pertanyaan: '', jawaban: '', kata_kunci: '', urutan: 0 }
const ambilFaq = async () => {
  const { data, error } = await supabase.from('faq').select('*').order('urutan').order('id')
  if (error) throw error
  return data
}

export default function KelolaFaq() {
  const { data, memuat, galat, muat } = useBeritaAcara(ambilFaq)
  const [f, setF] = useState(KOSONG)
  const [hapus, setHapus] = useState(null)
  const [pesan, setPesan] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const jalankan = async (query, sukses) => {
    setBusy(true)
    const { error } = await query
    setBusy(false)
    if (error) { setPesan(`Gagal: ${error.message}`); return false }
    setPesan(sukses)
    muat()
    return true
  }

  const simpan = async (e) => {
    e.preventDefault()
    const { id, ...isi } = f
    const row = {
      ...isi, kategori: f.kategori.trim(), pertanyaan: f.pertanyaan.trim(), jawaban: f.jawaban.trim(), urutan: Number(f.urutan) || 0,
      kata_kunci: f.kata_kunci.split(',').map((k) => k.trim()).filter(Boolean),
    }
    const tabel = supabase.from('faq')
    const query = (id ? tabel.update(row).eq('id', id) : tabel.insert(row)).select().single()
    if (await jalankan(query, 'FAQ disimpan.')) setF(KOSONG)
  }

  return (
    <>
      <Card>
        <form onSubmit={simpan} className="space-y-4">
          <h2 className="text-lg text-maroon">{f.id ? 'Ubah pertanyaan' : 'Tambah pertanyaan'}</h2>
          <Field label="Kategori"><input required minLength={2} maxLength={40} className={inputCls} value={f.kategori} onChange={set('kategori')} /></Field>
          <Field label="Pertanyaan"><input required minLength={5} maxLength={160} className={inputCls} value={f.pertanyaan} onChange={set('pertanyaan')} /></Field>
          <Field label="Jawaban"><textarea required minLength={2} maxLength={2000} rows={4} className={inputCls} value={f.jawaban} onChange={set('jawaban')} /></Field>
          <Field label="Kata kunci" hint="Pisahkan dengan koma, contoh: daftar, anggota, rekrutmen"><input className={inputCls} value={f.kata_kunci} onChange={set('kata_kunci')} /></Field>
          <Field label="Urutan" hint="Angka kecil tampil lebih dulu."><input type="number" className={inputCls} value={f.urutan} onChange={set('urutan')} /></Field>
          <div className="flex justify-end gap-2">
            {f.id && <Button type="button" variant="outline" onClick={() => setF(KOSONG)}>Batal</Button>}
            <Button type="submit" disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Button>
          </div>
        </form>
      </Card>
      {pesan && <p role="status" className="rounded-lg bg-sand p-3 text-sm text-maroon">{pesan}</p>}
      {memuat ? <p>Memuat...</p> : galat ? <p className="text-red-700">Gagal memuat FAQ.</p> : data?.map((x) => (
        <Card key={x.id} className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-stone-500">{x.kategori}</p>
            <p className="font-semibold">{x.pertanyaan}</p>
            <p className="text-sm text-stone-600">{x.jawaban}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => { setF({ ...x, kata_kunci: x.kata_kunci.join(', ') }); window.scrollTo({ top: 0 }) }}>Ubah</Button>
            <Button variant="outline" onClick={() => setHapus(x)}>Hapus</Button>
          </div>
        </Card>
      ))}
      {hapus && <Konfirmasi judul="Hapus FAQ?" teks={hapus.pertanyaan} busy={busy} onBatal={() => setHapus(null)}
        onOk={async () => { await jalankan(supabase.from('faq').delete().eq('id', hapus.id).select().single(), 'FAQ dihapus.'); setHapus(null) }} />}
    </>
  )
}
