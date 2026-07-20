import { useForm } from '../utils/hooks'
import api from '../services/api'

const ApplicationForm = ({ onSuccess, onClose, initialData = null }) => {
  const handleSubmit = async (values) => {
    if (initialData?._id) {
      await api.put(`/applications/${initialData._id}`, values)
    } else {
      await api.post('/applications', values)
    }
    onSuccess()
  }

  const { values, handleChange, handleSubmit: onSubmit, error, loading } = useForm(
    initialData || {
      companyName: '',
      role: '',
      status: 'Saved',
      jobSource: '',
      jobLink: '',
      appliedDate: '',
      deadline: '',
      notes: '',
    },
    handleSubmit,
  )

  return (
    <form onSubmit={onSubmit} className="form-grid">
      <label>
        Company Name
        <input
          name="companyName"
          value={values.companyName}
          onChange={handleChange}
          placeholder="e.g., Google"
          required
        />
      </label>

      <label>
        Role
        <input
          name="role"
          value={values.role}
          onChange={handleChange}
          placeholder="e.g., Senior Engineer"
          required
        />
      </label>

      <label>
        Status
        <select name="status" value={values.status} onChange={handleChange}>
          <option>Saved</option>
          <option>Applied</option>
          <option>Referral Requested</option>
          <option>Referral Received</option>
          <option>Assessment</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
          <option>Withdrawn</option>
        </select>
      </label>

      <label>
        Job Source
        <input
          name="jobSource"
          value={values.jobSource}
          onChange={handleChange}
          placeholder="e.g., LinkedIn, Indeed"
        />
      </label>

      <label>
        Job Link
        <input
          name="jobLink"
          value={values.jobLink}
          onChange={handleChange}
          placeholder="https://..."
          type="url"
        />
      </label>

      <label>
        Applied Date
        <input
          name="appliedDate"
          value={values.appliedDate}
          onChange={handleChange}
          type="date"
        />
      </label>

      <label>
        Deadline
        <input
          name="deadline"
          value={values.deadline}
          onChange={handleChange}
          type="date"
        />
      </label>

      <label>
        Notes
        <textarea
          name="notes"
          value={values.notes}
          onChange={handleChange}
          placeholder="Any notes about this application..."
          rows="3"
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

export default ApplicationForm
