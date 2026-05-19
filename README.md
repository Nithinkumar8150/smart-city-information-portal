# 🏙️ Smart City: Community Grievance & Alert Platform

A robust, hyper-local community management platform designed to bridge the gap between citizens and city administration. This platform allows residents to report issues, receive real-time neighborhood alerts, and track city-wide announcements through a premium, high-performance interface.

---

## 📂 Project Structure

```text
smart-city-2/
├── backend/                # Flask Backend
│   ├── instance/           # SQLite Database location
│   ├── venv/               # Python Virtual Environment
│   ├── app.py              # Main API Routes & Logic (Restructured)
│   ├── models.py           # Database Schema (Relational)
│   ├── seed.py             # Core Data Seeding
│   └── seed_transport.py   # Transport Module Seeding
├── src/                    # React Frontend
│   ├── components/         # Reusable UI Components (MainLayout, etc.)
│   ├── contexts/           # Auth & Global State
│   ├── pages/              # Page Views (Dashboard, Alerts, etc.)
│   ├── data/               # Mock Data & Constants
│   └── lib/                # Utilities & Types
└── start-backend.bat       # One-click backend startup script
```

---

## 🚀 Getting Started

### **1. Backend Setup**
1. Ensure you have **Python 3.10+** installed.
2. Run `start-backend.bat` from the root directory.
   - This will automatically setup the virtual environment, install dependencies, and start the server at `http://localhost:5000`.
   - The database will be initialized automatically on the first run.

### **2. Frontend Setup**
1. Ensure you have **Node.js** installed.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Access the app at `http://localhost:8080`.
