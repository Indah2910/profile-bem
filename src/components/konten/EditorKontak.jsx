import { useCallback, useEffect, useState } from 'react'
import { KONTAK } from '../../config/site'
import { ambilKontak, hapusKontak, isiKontakContoh, tambahKontak, ubahKontak, urutkanKontak } from '../../services/konten'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Field, { inputCls } from '../ui/Field'
import Konfirmasi from '../ui/Konfirmasi'
import Modal from '../ui/Modal'

const kecil = 'rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors disabled:opacity-30'
const AMAN = /^(https?:\/\/|mailto:|tel:)/i

function FormKontak({ awal, onSimpan, onBatal }) {
  const [f, setF] = useState({ label: awal?.label ?? '', teks: awal?.teks ?? '', href: awal?.href ?? '' })
  const [galat, setGalat] = useState({})
  const [pesan, setPesan] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const simpan = async () => {
    const g = {}
    if (!f.label.trim()) g.label = 'Nama wajib diisi.'
    if (!f.teks.trim()) g.teks = 'Teks wajib diisi.'
    if (!AMAN.test(f.href.trim())) g.href = 'Tautan harus diawali https://, http://, mailto:, atau tel:'
    setGalat(g)
    if (Object.keys(g).length) return
    setBusy(true)
    try { await onSimpan({ label: f.label.trim(), teks: f.teks.trim(), href: f.href.trim() }) }
    catch { setPesan('Gagal menyimpan. Coba lagi.'); setBusy(false) }
  }

  return (
    <div className="space-y-4">
      <Field label="Nama" error={galat.label} hint="Contoh: Instagram, WhatsApp, Email"><input className={inputCls} value={f.label} onChange={set('label')} /></Field>
      <Field label="Teks yang tampil" error={galat.teks} hint="Contoh: @bem.harkatnegeri"><input className={inputCls} value={f.teks} onChange={set('teks')} /></Field>
      <Field label="Tautan" error={galat.href} hint="Contoh: https://instagram.com/bem.harkatnegeri atau mailto:bem@kampus.ac.id"><input className={inputCls} value={f.href} onChange={set('href')} /></Field>
      {pesan && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{pesan}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onBatal}>Batal</Button>
        <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Button>
      </div>
    </div>
  )
}

export default function EditorKontak() {
  const [daftar, setDaftar] = useState([])
  const [galat, setGalat] = useState('')
  const [form, setForm] = useState(null) // {} = tambah, { item } = ubah
  const [hapus, setHapus] = useState(null)
  const [busy, setBusy] = useState(false)

  const muat = useCallback(async () => {
    try { setDaftar(await ambilKontak()); setGalat('') }
    catch { setGalat('Data gagal dimuat. Pastikan migrasi-tahap-9.sql sudah dijalankan.') }
  }, [])
  useEffect(() => { muat() }, [muat])

  const simpan = async (k) => {
    if (form.item) await ubahKontak(form.item.id, k)
    else await tambahKontak({ ...k, urutan: daftar.length })
    setForm(null)
    await muat()
  }

  const geser = async (i, arah) => {
    const b = [...daftar]
    const j = i + arah
    if (j < 0 || j >= b.length) return
    ;[b[i], b[j]] = [b[j], b[i]]
    setDaftar(b)
    try { await urutkanKontak(b) } catch { setGalat('Urutan gagal disimpan.'); muat() }
  }

  const konfirmHapus = async () => {
    setBusy(true)
    try { await hapusKontak(hapus.id); setHapus(null); await muat() }
    catch { setGalat('Kontak gagal dihapus.'); setHapus(null) }
    setBusy(false)
  }

  const contoh = async () => {
    try { await isiKontakContoh(KONTAK); await muat() } catch { setGalat('Gagal menyalin contoh.') }
  }

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg">Kontak di footer</h3>
          <p className="text-sm text-stone-600">Instagram, TikTok, email, dan lainnya yang tampil di bagian bawah web.</p>
        </div>
        <Button onClick={() => setForm({})}>+ Tambah kontak</Button>
      </div>
      {galat && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{galat}</p>}

      {daftar.length === 0 ? (
        <div className="rounded-xl bg-cream p-5 text-sm text-stone-700">
          <p>Belum ada kontak di database, jadi footer memakai data contoh dari kode.</p>
          <div className="mt-3"><Button variant="outline" onClick={contoh}>Mulai dari data contoh</Button></div>
        </div>
      ) : (
        <ul className="divide-y divide-rose-100">
          {daftar.map((k, i) => (
            <li key={k.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="font-medium">{k.label}: {k.teks}</p>
                <p className="truncate text-xs text-stone-500">{k.href}</p>
              </div>
              <div className="flex gap-2">
                <button className={`${kecil} border-rose-200 hover:bg-cream`} onClick={() => geser(i, -1)} disabled={i === 0} aria-label="Naikkan">▲</button>
                <button className={`${kecil} border-rose-200 hover:bg-cream`} onClick={() => geser(i, 1)} disabled={i === daftar.length - 1} aria-label="Turunkan">▼</button>
                <button className={`${kecil} border-maroon text-maroon hover:bg-maroon hover:text-white`} onClick={() => setForm({ item: k })}>Ubah</button>
                <button className={`${kecil} border-red-300 text-red-700 hover:bg-red-50`} onClick={() => setHapus(k)}>Hapus</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {form && <Modal judul={form.item ? 'Ubah kontak' : 'Tambah kontak'} onTutup={() => setForm(null)}><FormKontak awal={form.item} onSimpan={simpan} onBatal={() => setForm(null)} /></Modal>}
      {hapus && <Konfirmasi judul="Hapus kontak?" busy={busy} onBatal={() => setHapus(null)} onOk={konfirmHapus} teks={`Kontak ${hapus.label} akan dihapus dari footer.`} />}
    </Card>
  )
}
