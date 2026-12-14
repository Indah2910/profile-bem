
export default function Tabs({ items, aktif, onChange }) {
  return (
    <div className="mb-6">
      <div
        role="tablist"
        aria-label="Pilih kelompok kepengurusan"
        className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-rose-100 bg-white/80 p-2 shadow-sm"
      >
        {items.map((it) => {
          const selected = it.id === aktif

          return (
            <button
              key={it.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange(it.id)}
              className={`relative shrink-0 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                selected
                  ? 'bg-maroon text-white shadow-md shadow-maroon/15'
                  : 'bg-transparent text-stone-600 hover:bg-rose-50 hover:text-maroon'
              }`}
            >
              {it.label}
            </button>
          )
        })}
      </div>

      <p className="mt-2 px-1 text-xs text-stone-400">
        Pilih kelompok untuk mengelola profil, anggota, dan program kerja.
      </p>
    </div>
  )
}
