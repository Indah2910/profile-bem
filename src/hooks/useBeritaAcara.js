import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function useBeritaAcara(pengambil, kunci) {
  const [s, setS] = useState({ data: null, memuat: Boolean(supabase), galat: false })
  const [versi, setVersi] = useState(0)
  useEffect(() => {
    if (!supabase) return
    let batal = false
    setS((v) => ({ ...v, memuat: true, galat: false }))
    pengambil(kunci)
      .then((data) => !batal && setS({ data, memuat: false, galat: false }))
      .catch(() => !batal && setS({ data: null, memuat: false, galat: true }))
    return () => { batal = true }
  }, [pengambil, kunci, versi])
  const muat = useCallback(() => setVersi((v) => v + 1), [])
  return { ...s, muat }
}
