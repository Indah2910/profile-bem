
export default function PilihKementerian({ items, aktif, onChange }) {
  return (
    <div className="mb-6">
      <div className="relative max-w-xl">
        <select
          aria-label="Pilih kementerian"
          value={aktif}
          onChange={(e) => onChange(e.target.value)}
        className="
        w-full appearance-none
        rounded-xl border border-rose-100
        bg-white px-5 py-5 pr-10
        text-base sm:text-lg font-semibold text-stone-700
        shadow-sm outline-none
        transition-all duration-200
        hover:border-maroon/40
        focus:border-maroon focus:ring-2 focus:ring-maroon/10
        cursor-pointer
        "
        >
          {items.map((it) => (
            <option key={it.id} value={it.id}>
              {it.label}
            </option>
          ))}
        </select>

        <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-maroon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      <p className="mt-2 px-1 text-xs text-stone-400">
        Pilih kementerian untuk melihat profil, anggota, dan program kerja.
      </p>
    </div>
  )
}
