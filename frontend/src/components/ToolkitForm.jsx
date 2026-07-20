import { useState, useEffect } from 'react'
import { useForm } from '../utils/hooks'
import api from '../services/api'

const ToolkitForm = ({ onSuccess, onClose, initialData = null }) => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const loadCategories = async () => {
      const response = await api.get('/categories')
      setCategories(response.data.data)
    }
    loadCategories()
  }, [])

  const handleSubmit = async (values) => {
    if (initialData?._id) {
      await api.put(`/toolkit/${initialData._id}`, values)
    } else {
      await api.post('/toolkit', values)
    }
    onSuccess()
  }

  const { values, handleChange, handleSubmit: onSubmit, error, loading } = useForm(
    initialData || {
      title: '',
      description: '',
      category: '',
      type: 'text',
      content: '',
      url: '',
    },
    handleSubmit,
  )

  return (
    <form onSubmit={onSubmit} className="form-grid">
      <label>
        Title
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          placeholder="e.g., Referral Request Template"
          required
        />
      </label>

      <label>
        Category
        <select name="category" value={values.category} onChange={handleChange} required>
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.title}
            </option>
          ))}
        </select>
      </label>

      <label>
        Type
        <select name="type" value={values.type} onChange={handleChange}>
          <option value="text">Text</option>
          <option value="link">Link</option>
          <option value="file">File</option>
          <option value="note">Note</option>
          <option value="template">Template</option>
        </select>
      </label>

      <label>
        Description
        <input
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Brief description"
        />
      </label>

      {values.type === 'link' ? (
        <label>
          URL
          <input
            name="url"
            value={values.url}
            onChange={handleChange}
            placeholder="https://..."
            type="url"
            required
          />
        </label>
      ) : (
        <label>
          Content
          <textarea
            name="content"
            value={values.content}
            onChange={handleChange}
            placeholder="Enter content..."
            rows="4"
          />
        </label>
      )}

      {error && <div className="form-error">{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update' : 'Create'}
        </button>
        <button type="button" className="btn-secondary" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default ToolkitForm
