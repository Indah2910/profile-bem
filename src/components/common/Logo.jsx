import logoBem from '../../assets/bem.PNG'
import logoKabinet from "../../assets/kabinet.PNG";
import useLogo from '../../hooks/useLogo'

const sumber = { bem: logoBem, kabinet: logoKabinet }
const alt = { bem: 'Logo BEM', kabinet: 'Logo Kabinet' }

export default function Logo({ variant = 'bem', size = 64, className = '' }) {
  const kustom = useLogo()
  const src = kustom[variant] ?? sumber[variant]
  return (
    <img
      src={src}
      alt={alt[variant]}
      style={{ height: size, width: 'auto' }}
      className={`transition-opacity duration-300 ${kustom.memuat ? 'opacity-0' : 'opacity-100'} ${className}`}
    />
  )
}
