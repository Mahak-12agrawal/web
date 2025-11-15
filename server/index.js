const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup
const dbPath = path.join(__dirname, 'assets.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.serialize(() => {
    // Assets table
    db.run(`CREATE TABLE IF NOT EXISTS assets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      serial_number TEXT UNIQUE,
      category TEXT,
      location TEXT,
      status TEXT DEFAULT 'Available',
      assigned_to TEXT,
      purchase_date TEXT,
      purchase_price REAL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Users table (for assignment)
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE,
      department TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Insert sample data if tables are empty
    db.get("SELECT COUNT(*) as count FROM assets", (err, row) => {
      if (row && row.count === 0) {
        const sampleAssets = [
          ['Laptop Dell XPS 15', 'LAP001', 'Electronics', 'Office A', 'Assigned', 'John Doe', '2024-01-15', 1299.99, 'High-performance laptop for development'],
          ['Office Chair', 'FUR001', 'Furniture', 'Office B', 'Available', null, '2024-02-01', 299.99, 'Ergonomic office chair'],
          ['Projector Epson', 'PRJ001', 'Electronics', 'Conference Room', 'Available', null, '2024-01-20', 599.99, 'HD Projector for presentations'],
          ['Printer HP LaserJet', 'PRT001', 'Electronics', 'Office A', 'Maintenance', null, '2023-12-10', 399.99, 'Laser printer for office use']
        ];
        
        const stmt = db.prepare("INSERT INTO assets (name, serial_number, category, location, status, assigned_to, purchase_date, purchase_price, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        sampleAssets.forEach(asset => {
          stmt.run(asset);
        });
        stmt.finalize();
        console.log('Sample assets inserted');
      }
    });

    db.get("SELECT COUNT(*) as count FROM users", (err, row) => {
      if (row && row.count === 0) {
        const sampleUsers = [
          ['John Doe', 'john.doe@company.com', 'IT'],
          ['Jane Smith', 'jane.smith@company.com', 'HR'],
          ['Bob Johnson', 'bob.johnson@company.com', 'Finance']
        ];
        
        const stmt = db.prepare("INSERT INTO users (name, email, department) VALUES (?, ?, ?)");
        sampleUsers.forEach(user => {
          stmt.run(user);
        });
        stmt.finalize();
        console.log('Sample users inserted');
      }
    });
  });
}

// API Routes

// Get all assets
app.get('/api/assets', (req, res) => {
  const { search, status, category } = req.query;
  let query = 'SELECT * FROM assets WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (name LIKE ? OR serial_number LIKE ? OR description LIKE ?)';
    const searchTerm = `%${search}%`;
    params.push(searchTerm, searchTerm, searchTerm);
  }

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get single asset
app.get('/api/assets/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM assets WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Asset not found' });
      return;
    }
    res.json(row);
  });
});

// Create asset
app.post('/api/assets', (req, res) => {
  const { name, serial_number, category, location, status, assigned_to, purchase_date, purchase_price, description } = req.body;
  
  if (!name) {
    res.status(400).json({ error: 'Asset name is required' });
    return;
  }

  db.run(
    'INSERT INTO assets (name, serial_number, category, location, status, assigned_to, purchase_date, purchase_price, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [name, serial_number || null, category || null, location || null, status || 'Available', assigned_to || null, purchase_date || null, purchase_price || null, description || null],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint')) {
          res.status(400).json({ error: 'Serial number already exists' });
          return;
        }
        res.status(500).json({ error: err.message });
        return;
      }
      db.get('SELECT * FROM assets WHERE id = ?', [this.lastID], (err, row) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.status(201).json(row);
      });
    }
  );
});

// Update asset
app.put('/api/assets/:id', (req, res) => {
  const { id } = req.params;
  const { name, serial_number, category, location, status, assigned_to, purchase_date, purchase_price, description } = req.body;

  db.run(
    'UPDATE assets SET name = ?, serial_number = ?, category = ?, location = ?, status = ?, assigned_to = ?, purchase_date = ?, purchase_price = ?, description = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [name, serial_number, category, location, status, assigned_to, purchase_date, purchase_price, description, id],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint')) {
          res.status(400).json({ error: 'Serial number already exists' });
          return;
        }
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Asset not found' });
        return;
      }
      db.get('SELECT * FROM assets WHERE id = ?', [id], (err, row) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json(row);
      });
    }
  );
});

// Delete asset
app.delete('/api/assets/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM assets WHERE id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Asset not found' });
      return;
    }
    res.json({ message: 'Asset deleted successfully' });
  });
});

// Get dashboard statistics
app.get('/api/dashboard/stats', (req, res) => {
  db.all(`
    SELECT 
      COUNT(*) as total,
      SUM(CASE WHEN status = 'Available' THEN 1 ELSE 0 END) as available,
      SUM(CASE WHEN status = 'Assigned' THEN 1 ELSE 0 END) as assigned,
      SUM(CASE WHEN status = 'Maintenance' THEN 1 ELSE 0 END) as maintenance,
      SUM(CASE WHEN status = 'Retired' THEN 1 ELSE 0 END) as retired,
      COUNT(DISTINCT category) as categories,
      COUNT(DISTINCT location) as locations
    FROM assets
  `, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows[0] || {});
  });
});

// Get all users
app.get('/api/users', (req, res) => {
  db.all('SELECT * FROM users ORDER BY name', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Create user
app.post('/api/users', (req, res) => {
  const { name, email, department } = req.body;
  
  if (!name || !email) {
    res.status(400).json({ error: 'Name and email are required' });
    return;
  }

  db.run(
    'INSERT INTO users (name, email, department) VALUES (?, ?, ?)',
    [name, email, department || null],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint')) {
          res.status(400).json({ error: 'Email already exists' });
          return;
        }
        res.status(500).json({ error: err.message });
        return;
      }
      db.get('SELECT * FROM users WHERE id = ?', [this.lastID], (err, row) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.status(201).json(row);
      });
    }
  );
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});

