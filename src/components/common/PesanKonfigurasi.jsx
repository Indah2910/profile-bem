export default function PesanKonfigurasi() {
  const env = import.meta.env
  const cek = [
    ['VITE_SUPABASE_URL', env.VITE_SUPABASE_URL],
    ['VITE_SUPABASE_ANON_KEY (atau VITE_SUPABASE_PUBLISHABLE_KEY)', env.VITE_SUPABASE_ANON_KEY ?? env.VITE_SUPABASE_PUBLISHABLE_KEY],
  ]
  const terbaca = Object.keys(env).filter((k) => k.startsWith('VITE_'))

  return (
    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-900">
      <p className="font-semibold">Supabase belum disambungkan</p>
      <ul className="mt-2 space-y-1">
        {cek.map(([nama, nilai]) => (
          <li key={nama}>{nilai ? '✓' : '✗'} {nama}: {nilai ? 'terbaca' : 'TIDAK terbaca'}</li>
        ))}
      </ul>
      <p className="mt-2">Variabel VITE_ yang terdeteksi Vite: {terbaca.length ? terbaca.join(', ') : '(tidak ada)'}</p>
    </div>
  )
}