import { useState, useEffect } from 'react'
import './AssetForm.css'

function AssetForm({ asset, users, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    serial_number: '',
    category: '',
    location: '',
    status: 'Available',
    assigned_to: '',
    purchase_date: '',
    purchase_price: '',
    description: ''
  })

  useEffect(() => {
    if (asset) {
      setFormData({
        name: asset.name || '',
        serial_number: asset.serial_number || '',
        category: asset.category || '',
        location: asset.location || '',
        status: asset.status || 'Available',
        assigned_to: asset.assigned_to || '',
        purchase_date: asset.purchase_date || '',
        purchase_price: asset.purchase_price || '',
        description: asset.description || ''
      })
    }
  }, [asset])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim()) {
      alert('Asset name is required')
      return
    }
    onSave(formData)
  }

  const statuses = ['Available', 'Assigned', 'Maintenance', 'Retired']
  const commonCategories = ['Electronics', 'Furniture', 'Vehicles', 'Equipment', 'Software', 'Other']

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{asset ? 'Edit Asset' : 'Add New Asset'}</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>

        <form onSubmit={handleSubmit} className="asset-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Asset Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g., Laptop Dell XPS 15"
              />
            </div>

            <div className="form-group">
              <label htmlFor="serial_number">Serial Number</label>
              <input
                type="text"
                id="serial_number"
                name="serial_number"
                value={formData.serial_number}
                onChange={handleChange}
                placeholder="e.g., LAP001"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                list="categories"
                placeholder="Select or enter category"
              />
              <datalist id="categories">
                {commonCategories.map(cat => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Office A, Building 2"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="assigned_to">Assigned To</label>
              <input
                type="text"
                id="assigned_to"
                name="assigned_to"
                value={formData.assigned_to}
                onChange={handleChange}
                list="users"
                placeholder="Enter user name"
              />
              <datalist id="users">
                {users.map(user => (
                  <option key={user.id} value={user.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="purchase_date">Purchase Date</label>
              <input
                type="date"
                id="purchase_date"
                name="purchase_date"
                value={formData.purchase_date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="purchase_price">Purchase Price ($)</label>
              <input
                type="number"
                id="purchase_price"
                name="purchase_price"
                value={formData.purchase_price}
                onChange={handleChange}
                step="0.01"
                min="0"
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Additional details about the asset..."
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {asset ? 'Update Asset' : 'Add Asset'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AssetForm

