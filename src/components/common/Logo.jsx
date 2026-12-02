import logoBem from '../../assets/bem.png'
import logoKabinet from '../../assets/kabinet.png'

const sumber = { bem: logoBem, kabinet: logoKabinet }
const alt = { bem: 'Logo BEM', kabinet: 'Logo Kabinet' }

export default function Logo({ variant = 'bem', size = 64, className = '' }) {
  return (
    <img
      src={sumber[variant]}
      alt={alt[variant]}
      style={{ height: size, width: 'auto' }}
      className={className}
    />
  )
}