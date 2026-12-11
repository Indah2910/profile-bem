import { MISI, TENTANG, VISI } from '../data/profil'
import { ambilProfil } from '../services/konten'
import useData from './useData'

export const PROFIL_BAWAAN = { tentang: TENTANG, visi: VISI, misi: MISI }

// Teks "Apa itu BEM", visi, dan misi. Isi dari database menggantikan teks contoh di src/data/profil.js.
export default function useProfil() {
  const { data } = useData('profil', ambilProfil, null)
  return {
    tentang: data?.tentang || PROFIL_BAWAAN.tentang,
    visi: data?.visi || PROFIL_BAWAAN.visi,
    misi: data?.misi?.length ? data.misi : PROFIL_BAWAAN.misi,
  }
}
