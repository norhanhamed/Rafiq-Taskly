import { Navigate, Outlet } from 'react-router'
import Cookies from '../Utils/cookies'

export default function ProtectedRoute() {
  const accessToken = Cookies.get('access_token')

  return accessToken ? <Outlet /> : <Navigate to="/login" replace />
}