import { useState } from 'react'
import Button from '../ui/Button'
import Field, { inputCls } from '../ui/Field'
import UnggahFoto from './UnggahFoto'

// awal = baris pengurus yang diedit. perluJabatan = tampilkan isian jabatan (untuk anggota).
export default function FormPengurus({ awal, perluJabatan, onSimpan, onBatal }) {
  const [nama, setNama] = useState(awal?.nama ?? '')
  const [jabatan, setJabatan] = useState(awal?.jabatan ?? '')
  const [file, setFile] = useState(null)
  const [hapusFoto, setHapusFoto] = useState(false)
  const [galat, setGalat] = useState('')
  const [busy, setBusy] = useState(false)
  const urlSaatIni = hapusFoto ? null : awal?.foto_url

  const simpan = async () => {
    if (nama.trim().length < 2) return setGalat('Nama minimal 2 karakter.')
    setBusy(true)
    setGalat('')
    try { await onSimpan({ nama: nama.trim(), jabatan: jabatan.trim(), file, hapusFoto }) }
    catch (e) { setGalat(e?.code === '23505' ? 'Kelompok ini sudah punya kepala.' : 'Gagal menyimpan. Coba lagi.'); setBusy(false) }
  }

  return (
    <div className="space-y-4">
      <Field label="Nama lengkap"><input className={inputCls} maxLength={80} value={nama} onChange={(e) => setNama(e.target.value)} /></Field>
      {perluJabatan && <Field label="Jabatan" hint="Contoh: Staf Administrasi"><input className={inputCls} maxLength={60} value={jabatan} onChange={(e) => setJabatan(e.target.value)} /></Field>}
      <UnggahFoto bulat label="Foto" url={urlSaatIni} file={file} onPilih={setFile} />
      {awal?.foto_url && !file && !hapusFoto && (
        <button type="button" onClick={() => setHapusFoto(true)} className="text-xs text-red-700 underline">Hapus foto saat ini</button>
      )}
      {galat && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{galat}</p>}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onBatal}>Batal</Button>
        <Button onClick={simpan} disabled={busy}>{busy ? 'Menyimpan...' : 'Simpan'}</Button>
      </div>
    </div>
  )
}
