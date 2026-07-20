import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'

const AppShell = () => {
  const { user } = useAuth()

  return (
    <div className="app-shell">
      <aside className="sidebar glass-card">
        <div className="brand">CareerVault</div>
        <nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/toolkit">Toolkit</NavLink>
          <NavLink to="/applications">Applications</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </nav>
        <div className="profile-panel">
          <span>{user?.email}</span>
          <small>{user?.theme === 'dark' ? 'Dark' : 'Light'} theme</small>
        </div>
      </aside>
      <main className="content-shell">
        <header className="topbar glass-card">
          <div>Welcome back, {user?.name || user?.email}</div>
        </header>
        <Outlet />
      </main>
    </div>
  )
}

export default AppShell
