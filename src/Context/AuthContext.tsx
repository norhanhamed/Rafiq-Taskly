
import { createContext, useEffect, useState } from 'react'
import Cookies from '../Utils/cookies'

type User = {
  email: string
  name: string
  department: string
}

type AuthContextType = {
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>>
  loading: boolean
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function getUser() {
      const accessToken = Cookies.get('access_token')
      const refreshToken = Cookies.get('refresh_token')

      try {
        if (!accessToken && !refreshToken) return

        // 1. Try access token first
        if (accessToken) {
          const response = await fetch(
            `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`,
            {
              headers: {
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                Authorization: `Bearer ${accessToken}`,
              },
            },
          )

          if (response.ok) {
            const result = await response.json()

            setUser({
              email: result.email,
              name: result.user_metadata.name,
              department: result.user_metadata.department || '',
            })

            return
          }
        }

        // 2. Refresh access token
        if (!refreshToken) return

        const refreshResponse = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
            body: JSON.stringify({
              refresh_token: refreshToken,
            }),
          },
        )

        const refreshResult = await refreshResponse.json()

        if (!refreshResponse.ok) {
          Cookies.remove('access_token')
          Cookies.remove('refresh_token')
          Cookies.remove('remember_me')
          return
        }

        // 3. Save new tokens
        const rememberMe = Cookies.get('remember_me') === 'true'

        if (rememberMe) {
          Cookies.set(
            'access_token',
            refreshResult.access_token,
            refreshResult.expires_in,
          )

          Cookies.set(
            'refresh_token',
            refreshResult.refresh_token,
            60 * 60 * 24 * 30,
          )
        } else {
          Cookies.set('access_token', refreshResult.access_token)
          Cookies.set('refresh_token', refreshResult.refresh_token)
        }

        // 4. Restore user
        const user = refreshResult.user

        if (user) {
          setUser({
            email: user.email,
            name: user.user_metadata.name,
            department: user.user_metadata.department || '',
          })
        }
      } catch (error) {
        console.error('Failed to restore user:', error)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
