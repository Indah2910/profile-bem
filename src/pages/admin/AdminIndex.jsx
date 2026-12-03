import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { BERANDA_ADMIN } from '../../data/peran'

// /admin langsung mengarahkan ke dashboard sesuai peran.
export default function AdminIndex() {
  const { role } = useAuth()
  return <Navigate to={BERANDA_ADMIN[role] ?? '/masuk'} replace />
}
