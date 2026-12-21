# FLYOO – Chat & Shop

FLYOO is an AI-powered local shopping platform designed to simplify shopping by connecting customers with nearby local stores.

## Project Overview

FLYOO aims to provide a convenient shopping experience through an AI-powered chat interface, location-based shopping and local store discovery.

**Tagline:** Chat & Shop

## Technology Stack

### Frontend
- React
- Vite
- TypeScript
- CSS

### Backend
- Python
- FastAPI
- SQLAlchemy

### Database and Infrastructure
- PostgreSQL
- PostGIS
- Redis
- Docker

## Project Structure

```text
flyoo/
├── backend/
├── web/
├── mobile/
├── ai-engine/
├── database/
├── docs/
│   └── screenshots/
├── deployment/
├── testing/
└── README.md
```

## Getting Started

### Prerequisites

Install the following tools:

- Python
- Node.js and npm
- Docker Desktop
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/kesha072/flyoo.git
cd flyoo
```

### 2. Start the Frontend

```bash
cd web
npm install
npm run dev
```

Open the local development URL:

http://localhost:5173/

### 3. Configure the Backend

Configure the database connection in:

`backend/.env`

Example:

```env
DATABASE_URL=postgresql+psycopg://USERNAME:PASSWORD@localhost:5433/DATABASE_NAME
```

Use your local PostgreSQL credentials and database configuration.

### 4. Start the Backend

From the repository root:

```powershell
$env:DATABASE_URL = (Get-Content backend/.env | Where-Object { $_ -match '^DATABASE_URL=' }) -replace '^DATABASE_URL=', ''

python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

http://127.0.0.1:8000

Health endpoint:

http://127.0.0.1:8000/health

Database health endpoint:

http://127.0.0.1:8000/database-health

## Documentation

Project documentation is available inside the `docs/` directory.

- `customer-journey.md` – Customer journey and six main screens.
- `day2-progress.md` – Development progress.
- `ui-testing-notes.md` – Frontend testing observations.
- `screenshots/` – Frontend UI screenshots.

## Current Development Status

- React frontend scaffold configured.
- FastAPI backend configured.
- PostgreSQL and PostGIS integration completed.
- Redis infrastructure configured.
- SQLAlchemy database integration completed.
- Backend health endpoints implemented.
- Backend automated tests configured.
- GitHub Actions CI configured.
- Customer journey documentation updated.
- Frontend location entry UI implemented.
- Frontend production build verified.

## Project Goal

To make local shopping more accessible and convenient through AI-powered interactions and location-aware shopping experiences.

---

**FLYOO – Chat & Shop**