import './AssetList.css'

function AssetList({ assets, onEdit, onDelete }) {
  const getStatusBadgeClass = (status) => {
    const statusClasses = {
      'Available': 'badge-success',
      'Assigned': 'badge-info',
      'Maintenance': 'badge-warning',
      'Retired': 'badge-danger'
    }
    return statusClasses[status] || 'badge-secondary'
  }

  if (assets.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📦</div>
        <h3>No assets found</h3>
        <p>Try adjusting your search filters or add a new asset</p>
      </div>
    )
  }

  return (
    <div className="asset-list">
      <div className="asset-grid">
        {assets.map(asset => (
          <div key={asset.id} className="asset-card">
            <div className="asset-header">
              <h3>{asset.name}</h3>
              <span className={`badge ${getStatusBadgeClass(asset.status)}`}>
                {asset.status}
              </span>
            </div>
            
            <div className="asset-details">
              {asset.serial_number && (
                <div className="detail-item">
                  <span className="detail-label">Serial:</span>
                  <span className="detail-value">{asset.serial_number}</span>
                </div>
              )}
              
              {asset.category && (
                <div className="detail-item">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{asset.category}</span>
                </div>
              )}
              
              {asset.location && (
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{asset.location}</span>
                </div>
              )}
              
              {asset.assigned_to && (
                <div className="detail-item">
                  <span className="detail-label">Assigned to:</span>
                  <span className="detail-value">{asset.assigned_to}</span>
                </div>
              )}
              
              {asset.purchase_price && (
                <div className="detail-item">
                  <span className="detail-label">Price:</span>
                  <span className="detail-value">${parseFloat(asset.purchase_price).toFixed(2)}</span>
                </div>
              )}
              
              {asset.description && (
                <div className="detail-item description">
                  <span className="detail-label">Description:</span>
                  <span className="detail-value">{asset.description}</span>
                </div>
              )}
            </div>
            
            <div className="asset-actions">
              <button
                className="btn btn-edit"
                onClick={() => onEdit(asset)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDelete(asset.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AssetList

