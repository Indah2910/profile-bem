import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { ambil, langgan } from '../lib/cache'

// Mengambil data dari Supabase (dengan cache). Jika gagal atau Supabase belum disambungkan, dipakai `awal`.
// Data dimuat ulang otomatis saat admin mengubahnya.
export default function useData(kunci, pengambil, awal) {
  const [s, setS] = useState({ data: awal, memuat: Boolean(supabase) })

  useEffect(() => {
    if (!supabase) return
    let batal = false
    const muat = () =>
      ambil(kunci, pengambil)
        .then((data) => !batal && setS({ data, memuat: false }))
        .catch(() => !batal && setS({ data: awal, memuat: false }))
    muat()
    const lepas = langgan(kunci, muat)
    return () => { batal = true; lepas() }
  }, [kunci]) // eslint-disable-line react-hooks/exhaustive-deps

  return s
}
