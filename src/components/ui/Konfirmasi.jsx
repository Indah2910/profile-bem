import Button from './Button'
import Modal from './Modal'

export default function Konfirmasi({ judul, teks, labelOk = 'Hapus', onOk, onBatal, busy = false }) {
  return (
    <Modal judul={judul} onTutup={onBatal} lebar="max-w-md">
      <p className="text-stone-700">{teks}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="outline" onClick={onBatal}>Batal</Button>
        <button onClick={onOk} disabled={busy}
          className="rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800 disabled:opacity-50">
          {busy ? 'Memproses...' : labelOk}
        </button>
      </div>
    </Modal>
  )
}
