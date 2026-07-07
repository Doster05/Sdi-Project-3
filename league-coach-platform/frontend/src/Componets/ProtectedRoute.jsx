import { Navigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import Loading from './Loading'

function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <Loading />
  }

  if (!user) {
    return <Navigate to='/login' replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to='/dashboard' replace />
  }

  return children
}

export default ProtectedRoute
