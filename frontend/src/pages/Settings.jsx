import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'
import { changePin } from '../services/auth.service.js'

const Settings = () => {
  const { user, logout } = useAuth()
  const [currentPin, setCurrentPin] = useState('')
  const [newPin, setNewPin] = useState('')
  const [message, setMessage] = useState('')

  const handleChangePin = async (e) => {
    e.preventDefault()
    setMessage('')
    try {
      await changePin({ currentPin, newPin })
      setMessage('PIN updated successfully')
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to update PIN')
    }
  }

  return (
    <div className="page-shell settings-page">
      <div className="panel glass-card">
        <h2>Settings</h2>
        <p>Signed in as {user?.email}</p>
        <form onSubmit={handleChangePin} className="form-grid">
          <label>
            Current PIN
            <input value={currentPin} onChange={(e) => setCurrentPin(e.target.value)} type="password" inputMode="numeric" maxLength="4" required />
          </label>
          <label>
            New PIN
            <input value={newPin} onChange={(e) => setNewPin(e.target.value)} type="password" inputMode="numeric" maxLength="4" required />
          </label>
          <button type="submit" className="btn-primary">Change PIN</button>
        </form>
        {message && <div className="form-note">{message}</div>}
        <button type="button" className="btn-secondary" onClick={logout}>Logout</button>
      </div>
    </div>
  )
}

export default Settings
