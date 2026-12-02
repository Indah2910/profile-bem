import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-50'

const variants = {
  primary: 'bg-maroon text-white hover:bg-maroon-dark',
  gold: 'bg-gold text-stone-900 hover:brightness-105',
  outline: 'border border-maroon text-maroon hover:bg-maroon hover:text-white',
  ghost: 'border border-white/50 text-white backdrop-blur hover:bg-white/15',
}

// Pakai prop `to` untuk link internal, `href` untuk link luar, selain itu jadi <button>.
export default function Button({ variant = 'primary', to, href, className = '', children, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...props}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}
