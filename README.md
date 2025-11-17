# 🇮🇳 VocalRoute - Voice Transport Assistant

A professional full-stack web application for voice-based transport enquiries in India. Built with React frontend and Node.js backend.

## 🏗️ Project Structure

```
vocalroute/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   └── package.json
├── server/                 # Node.js Backend
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── package.json           # Root package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone and setup:**
```bash
git clone [your-repo-url]
cd vocalroute
```

2. **Install all dependencies:**
```bash
npm run install-all
```

3. **Start development servers:**
```bash
npm run dev
```

This will start:
- React frontend on http://localhost:3000
- Node.js backend on http://localhost:5000

### Individual Commands

```bash
# Install dependencies
npm run install-server    # Install server dependencies
npm run install-client    # Install client dependencies

# Development
npm run server            # Start backend only
npm run client            # Start frontend only
npm run dev              # Start both concurrently

# Production
npm run build            # Build React app
npm start               # Start production server
```

## 🔧 API Endpoints

- `GET /api` - API information
- `GET /api/health` - Health check

## 📱 Features

- ✅ Professional full-stack architecture
- ✅ React frontend with modern UI
- ✅ Express.js backend with security middleware
- ✅ Environment configuration
- ✅ Development and production scripts
- ✅ CORS enabled for cross-origin requests

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router
- Axios for API calls

**Backend:**
- Node.js
- Express.js
- Helmet (Security)
- CORS
- Morgan (Logging)

## 👥 Development

Ready for Phase 2 feature implementation!

---

© 2025 VocalRoute. All Rights Reserved.