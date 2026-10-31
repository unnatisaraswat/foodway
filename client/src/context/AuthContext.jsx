import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import apiClient from '../services/apiClient.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiClient.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo(() => ({
    user, loading,
    isAuthenticated: Boolean(user),
    isVendor: user?.role === 'vendor',
    isAdmin: user?.role === 'admin',
    async login(values) {
      const { data } = await apiClient.post('/auth/login', values)
      setUser(data.user)
      return data.user
    },
    async register(values) {
      const { data } = await apiClient.post('/auth/register', values)
      setUser(data.user)
      return data.user
    },
    async logout() {
      await apiClient.post('/auth/logout')
      setUser(null)
    }
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
