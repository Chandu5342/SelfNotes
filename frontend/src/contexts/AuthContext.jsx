import { createContext, useContext, useEffect, useState } from 'react'
import { fetchCurrentUser, loginUser, logoutUser, registerUser } from '../services/auth.service.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadUser = async () => {
    const token = window.localStorage.getItem('careerVaultToken')
    if (!token) {
      setLoading(false)
      return
    }
    try {
      const response = await fetchCurrentUser()
      setUser(response.data.data)
    } catch (err) {
      window.localStorage.removeItem('careerVaultToken')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUser()
  }, [])

  const login = async (values) => {
    const response = await loginUser(values)
    const token = response.data.data.token
    window.localStorage.setItem('careerVaultToken', token)
    setUser(response.data.data.user)
    return response
  }

  const register = async (values) => {
    const response = await registerUser(values)
    const token = response.data.data.token
    window.localStorage.setItem('careerVaultToken', token)
    setUser(response.data.data.user)
    return response
  }

  const logout = async () => {
    await logoutUser()
    window.localStorage.removeItem('careerVaultToken')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, logout, register, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
