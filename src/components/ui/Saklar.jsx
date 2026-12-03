export default function Saklar({ aktif, onUbah, label, deskripsi }) {
  return (
    <button type="button" role="switch" aria-checked={aktif} onClick={() => onUbah(!aktif)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-rose-200 bg-cream px-4 py-3 text-left transition hover:border-maroon/50">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-stone-500">{deskripsi}</span>
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${aktif ? 'bg-maroon' : 'bg-stone-300'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${aktif ? 'left-[1.375rem]' : 'left-0.5'}`} />
      </span>
    </button>
  )
}
