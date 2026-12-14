
import { useSearchParams } from 'react-router-dom'
import useStruktur from '../../hooks/useStruktur'
import { SITE } from '../../config/site'
import SectionTitle from '../../components/ui/SectionTitle'
import PimpinanSection from '../../components/struktur/PimpinanSection'
import KementerianDetail from '../../components/struktur/KementerianDetail'
import PilihKementerian from '../../components/struktur/PilihKementerian'

export default function Struktur() {
  const { kementerian: KEMENTERIAN, memuat } = useStruktur()

  // Kementerian aktif disimpan di URL (?k=sosial)
  const [params, setParams] = useSearchParams()

  const aktif =
    KEMENTERIAN.find((k) => k.slug === params.get('k')) ??
    KEMENTERIAN[0]

  return (
    <div className={`mx-auto max-w-6xl px-4 py-10 transition-opacity duration-500 ${memuat ? 'opacity-0' : 'opacity-100'}`}>
      <h1 className="text-3xl font-bold text-maroon sm:text-4xl">
        Struktur Kabinet
      </h1>

      <p className="mb-8 mt-1 text-stone-600">
        {SITE.kabinet}, periode {SITE.periode}
      </p>

      <PimpinanSection />

      <div className="mt-16">
        <SectionTitle>Kementerian</SectionTitle>

        <PilihKementerian
          items={KEMENTERIAN.map((k) => ({
            id: k.slug,
            label: k.label,
          }))}
          aktif={aktif?.slug ?? ''}
          onChange={(slug) =>
            setParams({ k: slug }, { replace: true })
          }
        />

        {aktif && (
          <KementerianDetail
            key={aktif.slug}
            k={aktif}
          />
        )}
      </div>
    </div>
  )
}
