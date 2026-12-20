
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
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    async function getUser() {
      const accessToken = Cookies.get('access_token')

      if (!accessToken) return

      try {
        const response = await fetch(
          `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`,
          {
            headers: {
              apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
              Authorization: `Bearer ${accessToken}`,
            },
          },
        )

        if (!response.ok) return

        const result = await response.json()

        setUser({
          email: result.email,
          name: result.user_metadata.name,
          department: result.user_metadata.department || '',
        })
      } catch (error) {
        console.error('Failed to restore user:', error)
      }
    }

    getUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}
