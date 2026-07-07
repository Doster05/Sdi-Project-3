import { createContext, useContext, useEffect, useState } from 'react'
import { apiPost, apiGet } from '../services/api'

const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('leagueCoachToken'))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCurrentUser() {
      if (!token) {
        setLoading(false)
        return
      }

      try {
        const response = await apiGet('/auth/me', token)
        setUser(response.user)
      } catch (error) {
        localStorage.removeItem('leagueCoachToken')
        setToken(null)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    loadCurrentUser()
  }, [token])

  async function login(email, password) {
    const response = await apiPost('/auth/login', { email, password })
    localStorage.setItem('leagueCoachToken', response.token)
    setToken(response.token)
    setUser(response.user)
    return response.user
  }

  async function register(payload) {
    const response = await apiPost('/auth/register', payload)
    localStorage.setItem('leagueCoachToken', response.token)
    setToken(response.token)
    setUser(response.user)
    return response.user
  }

  function logout() {
    localStorage.removeItem('leagueCoachToken')
    setToken(null)
    setUser(null)
  }

  const value = { token, user, loading, login, register, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export { AuthProvider, useAuth }
