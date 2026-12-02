// terang = dipakai di atas latar maroon (teks dan garis jadi cream).
export default function SectionTitle({ children, terang = false }) {
  return (
    <div className="mb-7">
      <h2 className={`text-2xl font-bold sm:text-3xl ${terang ? 'text-white' : 'text-stone-900'}`}>{children}</h2>
      <div className="mt-2 flex items-center gap-1">
        <span className={`h-1 w-12 rounded ${terang ? 'bg-sand' : 'bg-maroon'}`} />
        <span className="h-1 w-3 rounded bg-gold" />
      </div>
    </div>
  )
}
