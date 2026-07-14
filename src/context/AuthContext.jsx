import { createContext, useContext, useState } from 'react'
import api from '../api/api.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('adminToken'))
  const [username, setUsername] = useState(() => localStorage.getItem('adminUsername'))

  const login = async (usernameInput, password) => {
    const res = await api.post('/auth/login', { username: usernameInput, password })
    localStorage.setItem('adminToken', res.data.token)
    localStorage.setItem('adminUsername', usernameInput)
    setToken(res.data.token)
    setUsername(usernameInput)
  }

  const logout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUsername')
    setToken(null)
    setUsername(null)
  }

  const value = {
    isAuthenticated: !!token,
    username,
    login,
    logout
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
