
import { supabase } from '../lib/supabase'
import { kompres } from '../utils/gambar'

const bucket = () => supabase.storage.from('berita-acara')

const cek = ({ data, error }) => {
  if (error) throw error
  return data
}

// Mengubah tanggal menjadi format Indonesia
export const tanggal = (d) => {
  if (!d) return '-'

  return new Date(`${d}`.slice(0, 10) + 'T00:00:00')
    .toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
}

// Nama organisasi ditampilkan apa adanya
export const namaUnit = (v) => v || '-'

// Mengambil URL foto dari Supabase Storage
export const urlFoto = (path) => {
  if (!path) return ''

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  return bucket().getPublicUrl(path).data.publicUrl
}

// Mengambil seluruh berita acara
export const ambilDaftar = async () => cek(
  await supabase
    .from('berita_acara')
    .select(`
      id,
      judul,
      deskripsi,
      tanggal_pelaksanaan,
      unit_pelaksana,
      tempat,
      tahun,
      foto_sampul
    `)
    .order('tanggal_pelaksanaan', { ascending: false })
)

// Mengambil detail berita acara beserta dokumentasinya
export async function ambilDetail(id) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    return null
  }

  return cek(
    await supabase
      .from('berita_acara')
      .select(`
        *,
        berita_acara_foto (*)
      `)
      .eq('id', id)
      .order('urutan', {
        referencedTable: 'berita_acara_foto',
        ascending: true,
      })
      .maybeSingle()
  )
}

// Upload gambar
async function unggah(file, daftar) {
  const blob = await kompres(file)

  const ekstensi = blob.type.split('/')[1] || 'jpg'
  const path = `${crypto.randomUUID()}.${ekstensi}`

  cek(
    await bucket().upload(path, blob, {
      contentType: blob.type,
    })
  )

  daftar.push(path)

  return path
}

// Menghapus gambar dari storage
const buang = async (paths) => {
  const daftar = paths.filter(Boolean)

  if (daftar.length) {
    cek(await bucket().remove(daftar))
  }
}

// Menyimpan berita acara baru atau memperbarui berita acara
export async function simpanBerita({
  awal,
  data,
  sampul,
  fotoBaru,
  fotoHapus,
}) {
  const baru = []
  let idBaru = null

  try {
    const isi = { ...data }

    // Upload foto sampul baru jika dipilih
    if (sampul) {
      isi.foto_sampul = await unggah(sampul, baru)
    }

    const tabel = supabase.from('berita_acara')

    let hasil

    if (awal) {
      hasil = await tabel
        .update(isi)
        .eq('id', awal.id)
        .select('id')
        .single()
    } else {
      hasil = await tabel
        .insert(isi)
        .select('id')
        .single()
    }

    const { id } = cek(hasil)

    if (!awal) {
      idBaru = id
    }

    // Menambahkan dokumentasi baru
    const mulai = Math.max(
      0,
      ...(awal?.berita_acara_foto ?? []).map(
        (f) => f.urutan || 0
      )
    ) + 1

    const rows = []

    for (const [i, file] of fotoBaru.entries()) {
      const path = await unggah(file, baru)

      rows.push({
        berita_acara_id: id,
        foto_url: path,
        urutan: mulai + i,
      })
    }

    if (rows.length) {
      cek(
        await supabase
          .from('berita_acara_foto')
          .insert(rows)
      )
    }

    // Menghapus dokumentasi yang dipilih
    if (fotoHapus.length) {
      cek(
        await supabase
          .from('berita_acara_foto')
          .delete()
          .in(
            'id',
            fotoHapus.map((f) => f.id)
          )
      )
    }

    // Menghapus foto lama dari storage
    const lama = fotoHapus.map((f) => f.foto_url)

    if (awal && sampul) {
      lama.push(awal.foto_sampul)
    }

    await buang(lama)

    return id
  } catch (error) {
    // Membersihkan unggahan baru jika penyimpanan gagal
    if (idBaru) {
      await supabase
        .from('berita_acara')
        .delete()
        .eq('id', idBaru)
    }

    await bucket().remove(baru).catch(() => {})

    throw error
  }
}

// Menghapus berita acara beserta seluruh fotonya
export async function hapusBerita(id) {
  const data = await ambilDetail(id)

  if (!data) return

  cek(
    await supabase
      .from('berita_acara')
      .delete()
      .eq('id', id)
      .select('id')
      .single()
  )

  await buang([
    data.foto_sampul,
    ...(data.berita_acara_foto ?? []).map(
      (f) => f.foto_url
    ),
  ])
}
