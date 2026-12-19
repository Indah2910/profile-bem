
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useStruktur from '../../hooks/useStruktur'
import { supabase } from '../../lib/supabase'
import B, { HEAD } from './maskot'
import './bara.css'

const SAMBUTAN = 'Halo! Aku Bara. Ada yang bisa aku bantu seputar BEM UHN?'

const ABAIKAN = new Set(
  'apa saja siapa bagaimana cara yang di ke dari dan atau ada itu ini bem uhn saya aku kah dong ya untuk dengan'.split(' ')
)

const kata = (t) =>
  t.toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((k) => k.length > 1 && !ABAIKAN.has(k))

const Maskot = ({ pose = 'hi', kepala, className }) => (
  <span
    className={className}
    dangerouslySetInnerHTML={{
      __html: B(pose, kepala ? HEAD : undefined),
    }}
  />
)

// Tombol pertanyaan cepat
const CEPAT = [
  ['Cara kirim aspirasi?', 'Bagaimana cara menyampaikan aspirasi?'],
  ['Siapa pengurusnya?', 'Siapa saja pengurus BEM UHN?'],
  ['Apa prokernya?', 'Apa saja program kerja BEM?'],
  ['Aspirasi anonim ngga?', 'Apakah aspirasi bisa dikirim secara anonim?'],
]

// FAQ otomatis dari data struktur organisasi
function faqStruktur({ pimpinan, kementerian }) {
  const jabatan = {
    presiden: 'Presiden',
    wakil: 'Wakil Presiden',
    sekretaris: 'Sekretaris',
    bendahara: 'Bendahara',
  }

  return [
    {
      kategori: 'Kepengurusan',
      pertanyaan: 'Siapa saja pengurus BEM UHN?',
      kata_kunci: [
        'pengurus',
        'presiden',
        'wakil',
        'sekretaris',
        'bendahara',
        'menteri',
      ],
      jawaban: [
        ...Object.entries(jabatan).map(
          ([k, v]) => `${v}: ${pimpinan[k]?.nama ?? '-'}`
        ),
        ...kementerian.map(
          (k) => `${k.label}: ${k.menteri?.nama ?? '-'}`
        ),
      ].join('\n'),
    },
    {
      kategori: 'Kepengurusan',
      pertanyaan: 'Apa saja kementerian yang ada di BEM?',
      kata_kunci: ['kementerian', 'departemen', 'divisi'],
      jawaban: kementerian.map((k) => `• ${k.label}`).join('\n'),
    },
    {
      kategori: 'Program Kerja',
      pertanyaan: 'Apa saja program kerja BEM?',
      kata_kunci: [
        'program',
        'kerja',
        'proker',
        'kegiatan',
        'agenda',
      ],
      jawaban:
        kementerian
          .filter((k) => k.proker?.length)
          .map(
            (k) =>
              `${k.label}\n${k.proker.map((p) => `• ${p.judul}`).join('\n')}`
          )
          .join('\n\n') || 'Program kerja belum tersedia.',
    },
  ]
}

function cari(teks, faq) {
  const q = kata(teks)

  return faq
    .map((f) => {
      const sasaran = new Set([
        ...kata(f.pertanyaan),
        ...(f.kata_kunci ?? []).flatMap(kata),
      ])

      const cocok = q.filter((k) => sasaran.has(k)).length
      const persis = f.pertanyaan.toLowerCase() === teks.toLowerCase()

      return {
        ...f,
        skor: persis ? 2 : cocok / (q.length || 1),
      }
    })
    .filter((f) => f.skor > 0)
    .sort((a, b) => b.skor - a.skor)
}

export default function Chatbot() {
  const [buka, setBuka] = useState(false)
  const [teks, setTeks] = useState('')
  const [pesan, setPesan] = useState([
    { dari: 'bot', isi: SAMBUTAN },
  ])
  const [dbFaq, setDbFaq] = useState([])
  const [ketik, setKetik] = useState(false)

  // Ukuran visual viewport untuk mengantisipasi keyboard HP
  const [viewport, setViewport] = useState({
    height: typeof window !== 'undefined' ? window.innerHeight : 700,
    offsetTop: 0,
    width: typeof window !== 'undefined' ? window.innerWidth : 400,
  })

  const akhir = useRef(null)
  const timer = useRef(null)
  const inputRef = useRef(null)

  const faq = [...faqStruktur(useStruktur()), ...dbFaq]

  // Deteksi tinggi layar yang terlihat saat keyboard muncul
  useEffect(() => {
    if (!buka) return

    const vv = window.visualViewport

    const perbaruiViewport = () => {
      setViewport({
        height: vv?.height ?? window.innerHeight,
        offsetTop: vv?.offsetTop ?? 0,
        width: vv?.width ?? window.innerWidth,
      })
    }

    perbaruiViewport()

    vv?.addEventListener('resize', perbaruiViewport)
    vv?.addEventListener('scroll', perbaruiViewport)
    window.addEventListener('resize', perbaruiViewport)

    return () => {
      vv?.removeEventListener('resize', perbaruiViewport)
      vv?.removeEventListener('scroll', perbaruiViewport)
      window.removeEventListener('resize', perbaruiViewport)
    }
  }, [buka])

  // Ambil FAQ dari Supabase
  useEffect(() => {
    if (!buka || !supabase || dbFaq.length) return

    supabase
      .from('faq')
      .select('kategori, pertanyaan, jawaban, kata_kunci')
      .order('urutan')
      .then(({ data }) => {
        if (data) setDbFaq(data)
      })
  }, [buka, dbFaq.length])

  // Scroll otomatis ke pesan terbaru
  useEffect(() => {
    akhir.current?.scrollIntoView({
      block: 'nearest',
      behavior: 'smooth',
    })
  }, [pesan, ketik, buka])

  useEffect(() => {
    return () => clearTimeout(timer.current)
  }, [])

  const kirim = (isi) => {
    const t = isi.trim()

    if (!t || ketik) return

    setPesan((p) => [...p, { dari: 'user', isi: t }])
    setTeks('')
    setKetik(true)

    timer.current = setTimeout(() => {
      const hasil = cari(t, faq)
      let balas

      if (/^(halo|hai|hi|assalamualaikum)\b/i.test(t)) {
        balas = {
          isi: 'Halo juga! Ada yang bisa saya bantu?',
        }
      } else if (/terima ?kasih|makasih/i.test(t)) {
        balas = {
          isi: 'Sama-sama! Senang bisa membantu. 🔥',
        }
      } else if (hasil[0]?.skor >= 0.5) {
        balas = {
          isi: hasil[0].jawaban,
        }
      } else {
        balas = {
          isi: 'Maaf, informasinya belum tersedia. Kamu bisa menyampaikannya lewat halaman Aspirasi atau Instagram @bem_kmharkatnegeri.',
          aspirasi: true,
        }
      }

      setPesan((p) => [...p, { dari: 'bot', ...balas }])
      setKetik(false)
    }, 600)
  }

  const chip =
    'rounded-full border border-maroon/30 bg-white px-3 py-2 text-left text-xs text-maroon transition hover:border-maroon hover:bg-rose-50'

  const avatar = (
    <Maskot
      kepala
      className="h-8 w-8 shrink-0 overflow-hidden drop-shadow-[0_2px_5px_rgba(128,0,32,0.25)]"
    />
  )

  // Jika keyboard terbuka, panel menyesuaikan visual viewport
  const mobile = viewport.width < 640

  const keyboardOpen =
  window.innerHeight - viewport.height > 150

  const panelStyle = mobile
    ? keyboardOpen
      ? {
          position: 'fixed',
          top: `${viewport.offsetTop + 8}px`,
          height: `${Math.max(200, viewport.height - 16)}px`,
          bottom: 'auto',
          right: '12px',
          left: '12px',
          width: 'auto',
        }
      : {
          position: 'fixed',
          top: 'auto',
          bottom: '80px',
          height: 'min(68dvh, 520px)',
          maxHeight: 'calc(100dvh - 110px)',
          right: '12px',
          left: '12px',
          width: 'auto',
        }
    : undefined

  return (
    <div
      className="bara-widget"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setBuka(false)
          inputRef.current?.blur()
        }
      }}
    >
      {buka && (
        <section
          aria-label="Chat dengan Bara"
          className="bara-panel animate-page flex flex-col overflow-hidden rounded-2xl border border-sand bg-white shadow-2xl"
          style={panelStyle}
        >
          {/* Header */}
          <header className="flex shrink-0 items-center gap-3 bg-maroon px-4 py-3 text-white">
            <Maskot
              kepala
              className="h-11 w-11 shrink-0 overflow-hidden drop-shadow-[0_3px_6px_rgba(0,0,0,0.18)]"
            />

            <div className="mr-auto leading-tight">
              <p className="font-bold">Bara</p>
              <p className="text-xs text-sand">
                FAQ · Seputar BEM UHN
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setBuka(false)
                inputRef.current?.blur()
              }}
              aria-label="Tutup chat"
              className="grid h-9 w-9 place-items-center rounded-full text-2xl leading-none text-sand transition hover:bg-white/10"
            >
              ×
            </button>
          </header>

          {/* Area percakapan */}
          <div
            className="bara-messages min-h-0 flex-1 space-y-3 overflow-y-auto bg-rose-50/50 p-3"
            aria-live="polite"
          >
            {pesan.map((m, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${
                  m.dari === 'user' ? 'justify-end' : ''
                }`}
              >
                {m.dari === 'bot' && avatar}

                <div className="max-w-[80%]">
                  <p
                    className={`whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                      m.dari === 'user'
                        ? 'rounded-br-sm bg-maroon text-white'
                        : 'rounded-bl-sm border border-sand/70 bg-white text-stone-800'
                    }`}
                  >
                    {m.isi}
                  </p>

                  {m.aspirasi && (
                    <Link
                      to="/aspirasi"
                      onClick={() => setBuka(false)}
                      className="mt-1 inline-block text-xs font-semibold text-maroon underline"
                    >
                      Buka halaman Aspirasi →
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {ketik && (
              <div className="flex items-center gap-2 text-xs text-stone-500">
                {avatar}
                <span className="rounded-xl border border-sand bg-white px-3 py-2">
                  Bara sedang mengetik...
                </span>
              </div>
            )}

            <div ref={akhir} />
          </div>

          {/* FAQ cepat */}
          {pesan.length === 1 && (
            <div className="bara-quick flex shrink-0 flex-wrap gap-2 border-t border-sand/60 p-3">
              {CEPAT.map(([label, tanya]) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => kirim(tanya)}
                  className={chip}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Form pencarian / pertanyaan */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              kirim(teks)
            }}
            className="bara-form flex shrink-0 gap-2 border-t border-sand/60 bg-white p-3"
          >
            <input
              ref={inputRef}
              value={teks}
              onChange={(e) => setTeks(e.target.value)}
              maxLength={200}
              aria-label="Pertanyaan"
              placeholder="Ketik pertanyaanmu..."
              enterKeyHint="send"
              autoComplete="off"
              className="bara-input min-w-0 flex-1 rounded-xl border border-sand bg-white px-4 py-2.5 text-base outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/10"
            />

            <button
              type="submit"
              disabled={!teks.trim() || ketik}
              aria-label="Kirim pertanyaan"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-maroon text-white transition hover:bg-maroon-dark disabled:opacity-40"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M3 4l18 8-18 8 3-8z" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Tombol maskot tanpa background */}
      <button
        type="button"
        onClick={() => setBuka(!buka)}
        aria-label={buka ? 'Tutup chat' : 'Buka chat dengan Bara'}
        aria-expanded={buka}
        className="bara-launcher grid h-[72px] w-[72px] place-items-center rounded-full border border-transparent bg-transparent transition-all duration-300 hover:-translate-y-1"
      >
        <Maskot
          pose={ketik ? 'think' : buka ? 'wave' : 'hi'}
          className="bara-launcher-mascot w-16 drop-shadow-[0_4px_8px_rgba(128,0,32,0.22)]"
        />
      </button>

      {/* Bentuk bulu yang dipakai sayap maskot */}
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
      >
        <defs>
          <path
            id="bf"
            d="M0 0C-30-45-30-150 0-200C30-150 30-45 0 0Z"
          />
        </defs>
      </svg>
    </div>
  )
}
