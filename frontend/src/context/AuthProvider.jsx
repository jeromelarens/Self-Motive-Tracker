import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { AuthContext } from './AuthContext.jsx'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    if (storedUser && token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      return JSON.parse(storedUser)
    }
    return null
  })
  
  const [loading, setLoading] = useState(false)

  const login = useCallback((data) => {
    setUser(data.user)
    localStorage.setItem('user', JSON.stringify(data.user))
    localStorage.setItem('token', data.token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
  }, [])

  useEffect(() => {
    setLoading(false)
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}