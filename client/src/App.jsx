import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Dashboard from './components/Dashboard'
import AssetList from './components/AssetList'
import AssetForm from './components/AssetForm'
import SearchBar from './components/SearchBar'

const API_URL = 'http://localhost:3001/api'

function App() {
  const [assets, setAssets] = useState([])
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingAsset, setEditingAsset] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [error, setError] = useState(null)
  const [serverConnected, setServerConnected] = useState(true)

  useEffect(() => {
    fetchAssets()
    fetchUsers()
    fetchStats()
  }, [])

  const fetchAssets = async () => {
    try {
      setError(null)
      const params = {}
      if (searchTerm) params.search = searchTerm
      if (statusFilter) params.status = statusFilter
      if (categoryFilter) params.category = categoryFilter

      const response = await axios.get(`${API_URL}/assets`, { params })
      setAssets(response.data)
      setLoading(false)
      setServerConnected(true)
    } catch (error) {
      console.error('Error fetching assets:', error)
      setLoading(false)
      setServerConnected(false)
      if (error.code === 'ECONNREFUSED') {
        setError('Cannot connect to server. Make sure the backend is running on port 3001.')
      } else {
        setError('Failed to load assets. Please try again.')
      }
    }
  }

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`)
      setUsers(response.data)
    } catch (error) {
      console.error('Error fetching users:', error)
      setServerConnected(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/dashboard/stats`)
      setStats(response.data)
      setServerConnected(true)
    } catch (error) {
      console.error('Error fetching stats:', error)
      setServerConnected(false)
    }
  }

  useEffect(() => {
    fetchAssets()
  }, [searchTerm, statusFilter, categoryFilter])

  const handleAddAsset = () => {
    setEditingAsset(null)
    setShowForm(true)
  }

  const handleEditAsset = (asset) => {
    setEditingAsset(asset)
    setShowForm(true)
  }

  const handleDeleteAsset = async (id) => {
    if (window.confirm('Are you sure you want to delete this asset?')) {
      try {
        await axios.delete(`${API_URL}/assets/${id}`)
        fetchAssets()
        fetchStats()
      } catch (error) {
        console.error('Error deleting asset:', error)
        alert('Error deleting asset')
      }
    }
  }

  const handleSaveAsset = async (assetData) => {
    try {
      if (editingAsset) {
        await axios.put(`${API_URL}/assets/${editingAsset.id}`, assetData)
      } else {
        await axios.post(`${API_URL}/assets`, assetData)
      }
      setShowForm(false)
      setEditingAsset(null)
      fetchAssets()
      fetchStats()
    } catch (error) {
      console.error('Error saving asset:', error)
      alert(error.response?.data?.error || 'Error saving asset')
    }
  }

  const handleCancelForm = () => {
    setShowForm(false)
    setEditingAsset(null)
  }

  const categories = [...new Set(assets.map(a => a.category).filter(Boolean))]

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>📦 Asset Tracking System</h1>
          <div className="server-status">
            <span className={`status-indicator ${serverConnected ? 'connected' : 'disconnected'}`}></span>
            <span>{serverConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>
        <button className="btn btn-primary" onClick={handleAddAsset}>
          + Add Asset
        </button>
      </header>

      <main className="app-main">
        <Dashboard stats={stats} />
        
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          categories={categories}
        />

        {error && (
          <div className="error-message">
            <span>⚠️ {error}</span>
            <button onClick={fetchAssets} className="btn btn-secondary">Retry</button>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading assets...</div>
        ) : (
          <AssetList
            assets={assets}
            onEdit={handleEditAsset}
            onDelete={handleDeleteAsset}
          />
        )}

        {showForm && (
          <AssetForm
            asset={editingAsset}
            users={users}
            onSave={handleSaveAsset}
            onCancel={handleCancelForm}
          />
        )}
      </main>
    </div>
  )
}

export default App

