
import { Navigate, Outlet } from 'react-router'
import { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'

export default function ProtectedRoute() {
  const auth = useContext(AuthContext)

  if (auth?.loading) {
    return <p>Loading...</p>
  }

  return auth?.user ? <Outlet /> : <Navigate to="/login" replace />
}
