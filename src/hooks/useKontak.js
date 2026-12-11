import { KONTAK } from '../config/site'
import { ambilKontak } from '../services/konten'
import useData from './useData'

export default function useKontak() {
  const { data, memuat } = useData('kontak', ambilKontak, null)
  if (memuat || !data?.length) return KONTAK
  return data.map((k) => ({ label: k.label, teks: k.teks, href: k.href }))
}
