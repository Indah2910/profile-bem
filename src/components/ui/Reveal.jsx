import useDilihat from '../../hooks/useDilihat'

export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const [ref, tampil] = useDilihat(0.12)
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: tampil ? `${delay}ms` : '0ms' }}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        tampil ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  )
}
