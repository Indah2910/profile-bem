export default function Card({ className = '', hover = false, children }) {
  return (
    <div
      className={`rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition duration-300 ${
        hover ? 'hover:-translate-y-1 hover:border-maroon/40 hover:shadow-lg' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
