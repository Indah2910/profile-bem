export const inputCls =
  'w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 outline-none transition focus:border-maroon focus:ring-2 focus:ring-maroon/20'

export default function Field({ label, hint, error, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-600">{error}</span>
        : hint ? <span className="mt-1 block text-xs text-stone-500">{hint}</span> : null}
    </label>
  )
}
