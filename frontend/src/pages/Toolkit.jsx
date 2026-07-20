import { useEffect, useState } from 'react'
import api from '../services/api.js'
import Modal from '../components/Modal.jsx'
import ToolkitForm from '../components/ToolkitForm.jsx'
import CategoryForm from '../components/CategoryForm.jsx'
import { useModal } from '../utils/hooks.js'

const Toolkit = () => {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingItem, setEditingItem] = useState(null)
  const [editingCategory, setEditingCategory] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const createItemModal = useModal()
  const createCategoryModal = useModal()
  const editItemModal = useModal()
  const editCategoryModal = useModal()

  const loadData = async () => {
    const [itemsRes, catsRes] = await Promise.all([api.get('/toolkit'), api.get('/categories')])
    setItems(itemsRes.data.data)
    setCategories(catsRes.data.data)
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [])

  const handleItemSuccess = async () => {
    await loadData()
    createItemModal.close()
    editItemModal.close()
    setEditingItem(null)
  }

  const handleCategorySuccess = async () => {
    await loadData()
    createCategoryModal.close()
    editCategoryModal.close()
    setEditingCategory(null)
  }

  const handleDeleteItem = async (id) => {
    await api.delete(`/toolkit/${id}`)
    await loadData()
    setDeleteConfirm(null)
  }

  const handleDeleteCategory = async (id) => {
    await api.delete(`/categories/${id}`)
    await loadData()
  }

  const toggleFavorite = async (id) => {
    await api.patch(`/toolkit/${id}/favorite`)
    await loadData()
  }

  const getCategoryName = (catId) => {
    return categories.find((c) => c._id === catId)?.title || 'Uncategorized'
  }

  return (
    <div className="page-shell toolkit-page">
      <div className="panel glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0 }}>Toolkit</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={createCategoryModal.open} className="btn-secondary">
              + Category
            </button>
            <button onClick={createItemModal.open} className="btn-primary">
              + Item
            </button>
          </div>
        </div>

        {categories.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '14px', color: '#cbd5e1', marginBottom: '12px' }}>Categories</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {categories.map((cat) => (
                <div key={cat._id} style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '8px 14px', borderRadius: '16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span>{cat.title}</span>
                  <button
                    onClick={() => setEditingCategory(cat) || editCategoryModal.open()}
                    style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer', fontSize: '12px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(cat._id)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '12px' }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <div className="empty-state">Loading toolkit…</div>
        ) : items.length === 0 ? (
          <div className="empty-state">No toolkit items yet. Add your resume, messages, and links.</div>
        ) : (
          <ul className="item-list">
            {items.map((item) => (
              <li key={item._id} className="item-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <small style={{ color: '#94a3b8' }}>
                    {getCategoryName(item.category)} • {item.type}
                  </small>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <button
                    onClick={() => toggleFavorite(item._id)}
                    style={{ background: 'none', border: 'none', color: item.favorite ? '#f59e0b' : '#94a3b8', cursor: 'pointer', fontSize: '18px' }}
                  >
                    ★
                  </button>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => setEditingItem(item) || editItemModal.open()}
                      className="btn-secondary"
                      style={{ padding: '6px 10px', fontSize: '12px' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(item._id)}
                      style={{ padding: '6px 10px', fontSize: '12px', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'none', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Modal isOpen={createItemModal.isOpen} onClose={createItemModal.close} title="Add New Toolkit Item">
        <ToolkitForm onSuccess={handleItemSuccess} onClose={createItemModal.close} />
      </Modal>

      <Modal isOpen={editItemModal.isOpen} onClose={editItemModal.close} title="Edit Toolkit Item">
        {editingItem && <ToolkitForm onSuccess={handleItemSuccess} onClose={editItemModal.close} initialData={editingItem} />}
      </Modal>

      <Modal isOpen={createCategoryModal.isOpen} onClose={createCategoryModal.close} title="New Category">
        <CategoryForm onSuccess={handleCategorySuccess} onClose={createCategoryModal.close} />
      </Modal>

      <Modal isOpen={editCategoryModal.isOpen} onClose={editCategoryModal.close} title="Edit Category">
        {editingCategory && <CategoryForm onSuccess={handleCategorySuccess} onClose={editCategoryModal.close} initialData={editingCategory} />}
      </Modal>

      {deleteConfirm && (
        <Modal isOpen={true} onClose={() => setDeleteConfirm(null)} title="Delete Item">
          <p style={{ marginBottom: '20px' }}>Are you sure you want to delete this toolkit item?</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button onClick={() => handleDeleteItem(deleteConfirm)} className="btn-primary" style={{ background: '#ef4444' }}>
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

export default Toolkit
