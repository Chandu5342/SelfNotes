import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

const Login = () => {
  const [email, setEmail] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [mode, setMode] = useState('login')
  const navigate = useNavigate()
  const { login, register } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (mode === 'login') {
        await login({ email, pin })
      } else {
        await register({ email, pin })
      }
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to authenticate')
    }
  }

  return (
    <div className="page-shell auth-page">
      <div className="auth-card glass-card">
        <h1>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
        <p>{mode === 'login' ? 'Enter your email and 4-digit PIN.' : 'Register with email and PIN.'}</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </label>
          <label>
            4 Digit PIN
            <input value={pin} onChange={(e) => setPin(e.target.value)} type="password" inputMode="numeric" maxLength="4" required />
          </label>
          {error && <div className="form-error">{error}</div>}
          <button type="submit" className="btn-primary">{mode === 'login' ? 'Login' : 'Register'}</button>
        </form>
        <button type="button" className="text-button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Create new account' : 'Already have an account? Login'}
        </button>
      </div>
    </div>
  )
}

export default Login
