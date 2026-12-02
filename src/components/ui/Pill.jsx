const NADA = {
  ok: 'bg-green-100 text-green-800',
  wip: 'bg-amber-100 text-amber-800',
  bad: 'bg-red-100 text-red-800',
  mu: 'bg-stone-100 text-stone-600',
  brand: 'bg-rose-100 text-maroon',
}

// nada: ok (hijau) | wip (kuning) | bad (merah) | mu (abu) | brand (maroon)
export default function Pill({ nada = 'mu', children }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${NADA[nada]}`}>
      {children}
    </span>
  )
}
