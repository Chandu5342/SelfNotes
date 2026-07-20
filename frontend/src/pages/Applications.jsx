import { useEffect, useState } from 'react'
import api from '../services/api.js'
import Modal from '../components/Modal.jsx'
import ApplicationForm from '../components/ApplicationForm.jsx'
import { useModal } from '../utils/hooks.js'

const Applications = () => {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingApp, setEditingApp] = useState(null)
  const createModal = useModal()
  const editModal = useModal()
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const loadApplications = async () => {
    const response = await api.get('/applications')
    setApplications(response.data.data)
    setLoading(false)
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const handleCreateSuccess = async () => {
    await loadApplications()
    createModal.close()
  }

  const handleEditSuccess = async () => {
    await loadApplications()
    editModal.close()
    setEditingApp(null)
  }

  const handleEdit = (app) => {
    setEditingApp(app)
    editModal.open()
  }

  const handleDelete = async (id) => {
    await api.delete(`/applications/${id}`)
    await loadApplications()
    setDeleteConfirm(null)
  }

  const statusColors = {
    'Saved': '#94a3b8',
    'Applied': '#3b82f6',
    'Referral Requested': '#8b5cf6',
    'Interview': '#10b981',
    'Offer': '#f59e0b',
    'Rejected': '#ef4444',
  }

  return (
    <div className="page-shell applications-page">
      <div className="panel glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0 }}>Applications</h2>
          <button onClick={createModal.open} className="btn-primary">
            + Add Application
          </button>
        </div>

        {loading ? (
          <div className="empty-state">Loading applications…</div>
        ) : applications.length === 0 ? (
          <div className="empty-state">No applications tracked yet. Create one to get started.</div>
        ) : (
          <div className="application-grid">
            {applications.map((app) => (
              <article key={app._id} className="app-card" style={{ position: 'relative' }}>
                <div style={{ flex: 1 }}>
                  <strong>{app.companyName}</strong>
                  <p>{app.role}</p>
                  <small>{app.jobSource && `Source: ${app.jobSource}`}</small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ display: 'block', color: statusColors[app.status], fontWeight: 600, marginBottom: '8px' }}>
                    {app.status}
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => handleEdit(app)} className="btn-secondary" style={{ padding: '6px 10px', fontSize: '12px' }}>
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(app._id)}
                      style={{ padding: '6px 10px', fontSize: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={createModal.isOpen} onClose={createModal.close} title="Add New Application">
        <ApplicationForm onSuccess={handleCreateSuccess} onClose={createModal.close} />
      </Modal>

      <Modal isOpen={editModal.isOpen} onClose={editModal.close} title="Edit Application">
        {editingApp && <ApplicationForm onSuccess={handleEditSuccess} onClose={editModal.close} initialData={editingApp} />}
      </Modal>

      {deleteConfirm && (
        <Modal isOpen={true} onClose={() => setDeleteConfirm(null)} title="Delete Application">
          <p style={{ marginBottom: '20px' }}>Are you sure you want to delete this application?</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button onClick={() => handleDelete(deleteConfirm)} className="btn-primary" style={{ background: '#ef4444' }}>
              Delete
            </button>
            <button onClick={() => setDeleteConfirm(null)} className="btn-secondary">
              Cancel
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default Applications
