import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useStruktur from '../../hooks/useStruktur'
import { supabase } from '../../lib/supabase'
import B, { HEAD } from './maskot'
import './bara.css'

const SAMBUTAN = 'Halo! Aku Bara. Ada yang bisa aku bantu seputar BEM UHN?'
const ABAIKAN = new Set('apa saja siapa bagaimana cara yang di ke dari dan atau ada itu ini bem uhn saya aku kah dong ya untuk dengan'.split(' '))
const kata = (t) => t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((k) => k.length > 1 && !ABAIKAN.has(k))
const Maskot = ({ pose = 'hi', kepala, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: B(pose, kepala ? HEAD : undefined) }} />
)

// [teks di tombol, pertanyaan FAQ]
const CEPAT = [
  ['Cara kirim aspirasi?', 'Bagaimana cara menyampaikan aspirasi?'],
  ['Siapa pengurusnya?', 'Siapa saja pengurus BEM UHN?'],
  ['Apa prokernya?', 'Apa saja program kerja BEM?'],
  ['Aspirasi anonim ngga?', 'Apakah aspirasi bisa dikirim secara anonim?'],
]

// Jawaban yang disusun otomatis dari data struktur organisasi.
function faqStruktur({ pimpinan, kementerian }) {
  const jabatan = { presiden: 'Presiden', wakil: 'Wakil Presiden', sekretaris: 'Sekretaris', bendahara: 'Bendahara' }
  return [
    {
      kategori: 'Kepengurusan', pertanyaan: 'Siapa saja pengurus BEM UHN?', kata_kunci: ['pengurus', 'presiden', 'wakil', 'sekretaris', 'bendahara', 'menteri'],
      jawaban: [
        ...Object.entries(jabatan).map(([k, v]) => `${v}: ${pimpinan[k]?.nama ?? '-'}`),
        ...kementerian.map((k) => `${k.label}: ${k.menteri?.nama ?? '-'}`),
      ].join('\n'),
    },
    {
      kategori: 'Kepengurusan', pertanyaan: 'Apa saja kementerian yang ada di BEM?', kata_kunci: ['kementerian', 'departemen', 'divisi'],
      jawaban: kementerian.map((k) => `• ${k.label}`).join('\n'),
    },
    {
      kategori: 'Program Kerja', pertanyaan: 'Apa saja program kerja BEM?', kata_kunci: ['program', 'kerja', 'proker', 'kegiatan', 'agenda'],
      jawaban: kementerian.filter((k) => k.proker?.length)
        .map((k) => `${k.label}\n${k.proker.map((p) => `• ${p.judul}`).join('\n')}`).join('\n\n') || 'Program kerja belum tersedia.',
    },
  ]
}

function cari(teks, faq) {
  const q = kata(teks)
  return faq.map((f) => {
    const sasaran = new Set([...kata(f.pertanyaan), ...(f.kata_kunci ?? []).flatMap(kata)])
    const cocok = q.filter((k) => sasaran.has(k)).length
    const persis = f.pertanyaan.toLowerCase() === teks.toLowerCase()
    return { ...f, skor: persis ? 2 : cocok / (q.length || 1) }
  }).filter((f) => f.skor > 0).sort((a, b) => b.skor - a.skor)
}

export default function Chatbot() {
  const [buka, setBuka] = useState(false)
  const [teks, setTeks] = useState('')
  const [pesan, setPesan] = useState([{ dari: 'bot', isi: SAMBUTAN }])
  const [dbFaq, setDbFaq] = useState([])
  const [ketik, setKetik] = useState(false)
  const akhir = useRef(null)
  const timer = useRef(null)
  const faq = [...faqStruktur(useStruktur()), ...dbFaq]

  useEffect(() => {
    if (!buka || !supabase || dbFaq.length) return
    supabase.from('faq').select('kategori, pertanyaan, jawaban, kata_kunci').order('urutan')
      .then(({ data }) => data && setDbFaq(data))
  }, [buka, dbFaq.length])
  useEffect(() => { akhir.current?.scrollIntoView({ block: 'nearest' }) }, [pesan, ketik, buka])
  useEffect(() => () => clearTimeout(timer.current), [])

  const kirim = (isi) => {
    const t = isi.trim()
    if (!t || ketik) return
    setPesan((p) => [...p, { dari: 'user', isi: t }])
    setTeks('')
    setKetik(true)
    timer.current = setTimeout(() => {
      const hasil = cari(t, faq)
      let balas
      if (/^(halo|hai|hi|assalamualaikum)\b/i.test(t)) balas = { isi: 'Halo juga! Ada yang bisa saya bantu?' }
      else if (/terima ?kasih|makasih/i.test(t)) balas = { isi: 'Sama-sama! Senang bisa membantu. 🔥' }
      else if (hasil[0]?.skor >= 0.5) balas = { isi: hasil[0].jawaban }
      else balas = { isi: 'Maaf, informasinya belum tersedia. Kamu bisa menyampaikannya lewat halaman Aspirasi atau Instagram @bem_kmharkatnegeri.', aspirasi: true }
      setPesan((p) => [...p, { dari: 'bot', ...balas }])
      setKetik(false)
    }, 600)
  }

  const chip = 'rounded-full border border-maroon/40 bg-white px-3 py-1.5 text-left text-xs text-maroon hover:bg-sand'
  const avatar = <Maskot kepala className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-cream" />

  return (
    <div className="fixed bottom-4 right-4 z-40" onKeyDown={(e) => e.key === 'Escape' && setBuka(false)}>
      {buka && (
        <section aria-label="Chat dengan Bara" className="animate-page absolute bottom-24 right-0 flex h-[min(520px,calc(100dvh-180px))] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-sand bg-white shadow-2xl">
          <header className="flex items-center gap-3 bg-maroon px-4 py-3 text-white">
            <Maskot kepala className="h-11 w-11 shrink-0 overflow-hidden rounded-full" />
            <div className="mr-auto leading-tight">
              <p className="font-bold">Bara</p>
              <p className="text-xs text-sand">FAQ · Seputar BEM UHN</p>
            </div>
            <button onClick={() => setBuka(false)} aria-label="Tutup chat" className="text-2xl leading-none text-sand">×</button>
          </header>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-rose-50/50 p-3" aria-live="polite">
            {pesan.map((m, i) => (
              <div key={i} className={`flex items-end gap-2 ${m.dari === 'user' ? 'justify-end' : ''}`}>
                {m.dari === 'bot' && avatar}
                <div className="max-w-[80%]">
                  <p className={`whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${m.dari === 'user' ? 'rounded-br-sm bg-maroon text-white' : 'rounded-bl-sm border border-sand/70 bg-white'}`}>{m.isi}</p>
                  {m.aspirasi && <Link to="/aspirasi" onClick={() => setBuka(false)} className="mt-1 inline-block text-xs font-semibold text-maroon underline">Buka halaman Aspirasi →</Link>}
                </div>
              </div>
            ))}
            {ketik && <p className="text-xs text-stone-500">Bara sedang mengetik...</p>}
            <div ref={akhir} />
          </div>

          {pesan.length === 1 && (
            <div className="flex shrink-0 flex-wrap gap-2 border-t border-sand/60 p-3">
              {CEPAT.map(([label, tanya]) => (
                <button key={label} onClick={() => kirim(tanya)} className={chip}>{label}</button>
              ))}
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); kirim(teks) }} className="flex shrink-0 gap-2 border-t border-sand/60 p-3">
            <input autoFocus value={teks} onChange={(e) => setTeks(e.target.value)} maxLength={200} aria-label="Pertanyaan" placeholder="Ketik pertanyaanmu..." className="min-w-0 flex-1 rounded-xl border border-sand bg-white px-4 py-2.5 text-base outline-none focus:border-maroon" />
            <button type="submit" disabled={!teks.trim() || ketik} aria-label="Kirim" className="grid w-12 place-items-center rounded-xl bg-maroon text-white disabled:opacity-40">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M3 4l18 8-18 8 3-8z" /></svg>
            </button>
          </form>
        </section>
      )}
      <button onClick={() => setBuka(!buka)} aria-label={buka ? 'Tutup chat' : 'Buka chat dengan Bara'} aria-expanded={buka} className="m-auto grid h-18 w-18 place-items-center rounded-full border border-sand bg-sand shadow-xl">
        <Maskot pose={ketik ? 'think' : buka ? 'wave' : 'hi'} className="w-16" />
      </button>
      {/* Bentuk bulu yang dipakai sayap maskot */}
      <svg width="0" height="0" className="absolute" aria-hidden="true"><defs><path id="bf" d="M0 0C-30-45-30-150 0-200C30-150 30-45 0 0Z" /></defs></svg>
    </div>
  )
}
