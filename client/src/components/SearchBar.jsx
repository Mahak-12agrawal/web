import './SearchBar.css'

function SearchBar({ searchTerm, setSearchTerm, statusFilter, setStatusFilter, categoryFilter, setCategoryFilter, categories }) {
  const statuses = ['Available', 'Assigned', 'Maintenance', 'Retired']

  return (
    <div className="search-bar">
      <div className="search-input-group">
        <input
          type="text"
          placeholder="Search assets by name, serial number, or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="filter-group">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          {statuses.map(status => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        {(statusFilter || categoryFilter || searchTerm) && (
          <button
            onClick={() => {
              setSearchTerm('')
              setStatusFilter('')
              setCategoryFilter('')
            }}
            className="btn btn-secondary clear-filters"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar

