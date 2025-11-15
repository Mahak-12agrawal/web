# Quick Start Guide

## Installation

All dependencies have been installed. You're ready to go! 🚀

## Running the Application

### Option 1: Run Both Servers Together (Recommended)
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:3001`
- Frontend development server on `http://localhost:5173`

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

## Accessing the Application

1. Open your web browser
2. Navigate to `http://localhost:5173`
3. You should see the Asset Tracking System dashboard

## Features to Try

1. **View Dashboard** - See statistics about your assets
2. **Add Asset** - Click "+ Add Asset" to create a new asset
3. **Search** - Use the search bar to find assets by name, serial number, or description
4. **Filter** - Filter assets by status or category
5. **Edit Asset** - Click "Edit" on any asset card to modify it
6. **Delete Asset** - Click "Delete" to remove an asset (with confirmation)

## Sample Data

The system comes with sample assets and users pre-loaded:
- 4 sample assets (Laptop, Office Chair, Projector, Printer)
- 3 sample users (John Doe, Jane Smith, Bob Johnson)

## Troubleshooting

### Server Connection Issues
- Make sure the backend server is running on port 3001
- Check the connection status indicator in the header (green = connected, red = disconnected)
- If disconnected, click "Retry" or restart the backend server

### Port Already in Use
- If port 3001 is in use, change it in `server/index.js`
- If port 5173 is in use, Vite will automatically use the next available port

### Database Issues
- The database file (`server/assets.db`) is created automatically
- If you need to reset, delete `server/assets.db` and restart the server

## Next Steps

- Customize asset categories and locations
- Add more users for asset assignment
- Export data (feature can be added)
- Add asset images (feature can be added)
- Set up authentication (feature can be added)

Enjoy your Asset Tracking System! 📦

