import { KABINET } from '../data/logo'
import { ambilKabinet } from '../services/konten'
import useData from './useData'

export default function useKabinet() {
  const { data } = useData('kabinet', ambilKabinet, null)
  return { ...KABINET, ...(data ?? {}) }
}
