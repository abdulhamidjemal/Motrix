
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth()

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Prevent access to unauthorized dashboards
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
