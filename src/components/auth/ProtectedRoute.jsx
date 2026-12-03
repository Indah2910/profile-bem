import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'

// Tanpa `allow`: cukup sudah login dan punya peran. Dengan `allow`: peran harus ada di daftar (Super Admin selalu boleh).
export default function ProtectedRoute({ allow, children }) {
  const { loading, session, role } = useAuth()

  if (loading) return <p className="p-10 text-center text-stone-500">Memuat...</p>
  if (!session || !role) return <Navigate to="/masuk" replace />
  if (allow && role !== 'super' && !allow.includes(role)) {
    return (
      <div className="mx-auto max-w-md p-10 text-center">
        <h2 className="text-2xl text-maroon">Tidak punya akses</h2>
        <p className="mb-5 mt-2 text-stone-600">Peranmu tidak bisa membuka halaman ini.</p>
        <Button to="/admin">Kembali ke dashboard</Button>
      </div>
    )
  }
  return children
}
