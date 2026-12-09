
import Cookies from '../Utils/cookies'

export default async function logoutRequest() {
  const accessToken = Cookies.get('access_token')

  if (!accessToken) {
    throw new Error('No access token found')
  }

  const response = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/logout`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
        Authorization: `Bearer ${accessToken}`,
      },
    }
  )

  if (!response.ok) {
    throw new Error('Logout failed , Please try again.')
  }

  Cookies.remove('access_token')
  Cookies.remove('refresh_token')

  return true
}
