import { useForm } from '../utils/hooks'
import api from '../services/api'

const CategoryForm = ({ onSuccess, onClose, initialData = null }) => {
  const handleSubmit = async (values) => {
    if (initialData?._id) {
      await api.put(`/categories/${initialData._id}`, values)
    } else {
      await api.post('/categories', values)
    }
    onSuccess()
  }

  const { values, handleChange, handleSubmit: onSubmit, error, loading } = useForm(
    initialData || {
      title: '',
      description: '',
    },
    handleSubmit,
  )

  return (
    <form onSubmit={onSubmit} className="form-grid">
      <label>
        Category Name
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          placeholder="e.g., Profiles, Resumes, Templates"
          required
        />
      </label>

      <label>
        Description
        <input
          name="description"
          value={values.description}
          onChange={handleChange}
          placeholder="Optional description"
        />
      </label>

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

export default CategoryForm
