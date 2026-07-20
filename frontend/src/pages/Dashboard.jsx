import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import Modal from '../components/Modal.jsx'
import ApplicationForm from '../components/ApplicationForm.jsx'
import ToolkitForm from '../components/ToolkitForm.jsx'
import { useModal } from '../utils/hooks.js'

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentApps, setRecentApps] = useState([])
  const navigate = useNavigate()
  const createAppModal = useModal()
  const createToolkitModal = useModal()

  useEffect(() => {
    const loadStats = async () => {
      const [statsRes, appsRes] = await Promise.all([api.get('/applications/stats'), api.get('/applications')])
      setStats(statsRes.data.data)
      setRecentApps(appsRes.data.data.slice(0, 5))
    }
    loadStats()
  }, [])

  const handleAppSuccess = async () => {
    createAppModal.close()
    navigate('/applications')
  }

  const handleToolkitSuccess = async () => {
    createToolkitModal.close()
    navigate('/toolkit')
  }

  return (
    <div className="page-shell dashboard-page">
      <div className="dashboard-grid">
        {/* Stats Section */}
        <section className="panel glass-card">
          <h2>Application Summary</h2>
          <div className="stat-grid">
            <div className="stat-card">
              <span>Total</span>
              <strong>{stats?.total ?? '—'}</strong>
            </div>
            <div className="stat-card">
              <span>Offers</span>
              <strong>{stats?.offers ?? '—'}</strong>
            </div>
            <div className="stat-card">
              <span>Interviews</span>
              <strong>{stats?.interviews ?? '—'}</strong>
            </div>
            <div className="stat-card">
              <span>Pending</span>
              <strong>{stats?.pending ?? '—'}</strong>
            </div>
          </div>
        </section>

        {/* Quick Actions Section */}
        <section className="panel glass-card">
          <h2>Quick Actions</h2>
          <div style={{ display: 'grid', gap: '12px' }}>
            <button onClick={createAppModal.open} className="btn-primary" style={{ justifyContent: 'flex-start', padding: '14px' }}>
              📋 Add Application
            </button>
            <button onClick={createToolkitModal.open} className="btn-primary" style={{ justifyContent: 'flex-start', padding: '14px' }}>
              📁 Add Toolkit Item
            </button>
            <button onClick={() => navigate('/toolkit')} className="btn-secondary" style={{ justifyContent: 'flex-start', padding: '14px' }}>
              📤 Manage Toolkit
            </button>
            <button onClick={() => navigate('/applications')} className="btn-secondary" style={{ justifyContent: 'flex-start', padding: '14px' }}>
              📊 View All Applications
            </button>
          </div>
        </section>

        {/* Recent Applications */}
        {recentApps.length > 0 && (
          <section className="panel glass-card">
            <h2>Recent Applications</h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {recentApps.map((app) => (
                <div
                  key={app._id}
                  style={{
                    padding: '14px',
                    background: 'rgba(15, 23, 42, 0.5)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                  onClick={() => navigate('/applications')}
                >
                  <strong>{app.companyName}</strong>
                  <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '14px' }}>{app.role}</p>
                  <small style={{ color: '#64748b' }}>{app.status}</small>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Modals */}
      <Modal isOpen={createAppModal.isOpen} onClose={createAppModal.close} title="Add New Application">
        <ApplicationForm onSuccess={handleAppSuccess} onClose={createAppModal.close} />
      </Modal>

      <Modal isOpen={createToolkitModal.isOpen} onClose={createToolkitModal.close} title="Add Toolkit Item">
        <ToolkitForm onSuccess={handleToolkitSuccess} onClose={createToolkitModal.close} />
      </Modal>
    </div>
  )
}

export default Dashboard
