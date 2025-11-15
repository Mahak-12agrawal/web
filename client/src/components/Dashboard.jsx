import './Dashboard.css'

function Dashboard({ stats }) {
  const statCards = [
    { label: 'Total Assets', value: stats.total || 0, color: '#667eea', icon: '📦' },
    { label: 'Available', value: stats.available || 0, color: '#28a745', icon: '✅' },
    { label: 'Assigned', value: stats.assigned || 0, color: '#17a2b8', icon: '👤' },
    { label: 'Maintenance', value: stats.maintenance || 0, color: '#ffc107', icon: '🔧' },
    { label: 'Retired', value: stats.retired || 0, color: '#dc3545', icon: '🏁' },
    { label: 'Categories', value: stats.categories || 0, color: '#6f42c1', icon: '📂' },
  ]

  return (
    <div className="dashboard">
      <h2>Dashboard Overview</h2>
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard

