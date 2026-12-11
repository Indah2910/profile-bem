import { SLIDES as STATIS } from '../data/slides'
import { ambilSlide } from '../services/konten'
import useData from './useData'

const MEMUAT = [{ id: 'memuat', src: null, caption: '' }]

// Foto slide dari database. Jika kosong, dipakai foto dari folder src/assets/hero (atau tampilan contoh).
export default function useSlides() {
  const { data, memuat } = useData('slide', ambilSlide, null)
  if (memuat) return { slides: MEMUAT, memuat }
  if (data?.length) return { slides: data.map((s) => ({ id: `db-${s.id}`, src: s.foto_url, caption: s.caption ?? '' })), memuat }
  return { slides: STATIS, memuat }
}
