import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { BERANDA_ADMIN } from '../../data/peran'

export default function ProtectedRoute({ allow, children }) {
  const { loading, session, role } = useAuth()

  if (loading) return <p className="p-10 text-center text-stone-500">Memuat...</p>
  if (!session || !role) return <Navigate to="/masuk" replace />
  if (allow && !allow.includes(role)) return <Navigate to={BERANDA_ADMIN[role] ?? '/masuk'} replace />
  return children
}
