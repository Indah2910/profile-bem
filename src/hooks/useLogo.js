import { ambilLogo } from '../services/konten'
import useData from './useData'

// Logo yang diunggah lewat dashboard. null berarti memakai logo bawaan dari kode.
export default function useLogo() {
  const { data, memuat } = useData('logo', ambilLogo, null)
  return { bem: data?.bem?.url ?? null, kabinet: data?.kabinet?.url ?? null, memuat }
}
