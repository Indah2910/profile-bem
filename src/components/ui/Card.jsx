
export default function Card({
  className = '',
  hover = false,
  children
}) {
  return (
    <div
      className={`rounded-2xl border border-rose-100/80 bg-white p-5 shadow-[0_2px_12px_rgba(80,20,30,0.035)] transition-all duration-300 sm:p-6 ${
        hover
          ? 'hover:-translate-y-0.5 hover:border-maroon/30 hover:shadow-lg'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
