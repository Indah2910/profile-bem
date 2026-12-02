export default function Tabs({ items, aktif, onChange }) {
  return (
    <div role="tablist" className="mb-6 flex gap-2 overflow-x-auto pb-2">
      {items.map((it) => (
        <button
          key={it.id}
          role="tab"
          aria-selected={it.id === aktif}
          onClick={() => onChange(it.id)}
          className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
            it.id === aktif ? 'border-maroon bg-maroon text-white' : 'border-rose-200 bg-white text-stone-700 hover:border-maroon'
          }`}
        >
          {it.label}
        </button>
      ))}
    </div>
  )
}
