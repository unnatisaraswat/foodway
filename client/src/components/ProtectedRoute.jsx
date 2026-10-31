import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ roles = [] }) {
  const { isAuthenticated, user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div className="container-foodway py-20"><div className="skeleton h-64 w-full" /></div>
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  if (roles.length && !roles.includes(user.role)) return <Navigate to="/" replace />
  return <Outlet />
}
