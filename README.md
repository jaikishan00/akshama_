# AI World – Full-Stack Web Application

An interactive educational web application about Artificial Intelligence, AI tools, real-world industry applications, machine learning concepts, and the future of AI. Originally built as a static HTML/CSS/JS site and refactored into a full-stack React + Node.js/Express + SQLite application.

## Tech Stack

- **Frontend:** React 19, React Router v7, Vite 6
- **Backend:** Node.js (v24+ with built-in `node:sqlite`), Express 5, CORS, Helmet
- **Database:** SQLite (`backend/data/aiworld.db`, auto-created and seeded on startup)

## Project Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── config/         # Environment configuration
│   │   ├── controllers/    # Route handlers (content, tools, applications, search, contact)
│   │   ├── db/             # SQLite connection & idempotent seed data
│   │   ├── middleware/     # Validation & error handling
│   │   ├── routes/         # Express API router (/api/*)
│   │   ├── app.js          # Express app setup
│   │   └── server.js       # HTTP server & graceful shutdown
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, SearchBox, Footer, Layout, NeuralNetworkSvg, BackToTop
│   │   ├── context/        # ThemeContext (dark/light mode persisted in localStorage)
│   │   ├── data/           # Fallback/initial site content
│   │   ├── hooks/          # Scroll & search highlight hook
│   │   ├── pages/          # HomePage, AboutPage, ToolsPage, ApplicationsPage, MachineLearningPage, FuturePage, ContactPage
│   │   ├── services/       # Fetch API client (/api/*)
│   │   ├── styles/         # Global CSS & theme variables
│   │   ├── App.jsx         # Client-side routing
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js      # Proxies /api to http://localhost:5000 in dev
│   └── package.json
├── index.html              # Original static HTML reference
├── style.css               # Original static CSS reference
└── script.js               # Original static JS reference
```

## Frontend Pages

| Route | Page Component | Description |
| --- | --- | --- |
| `/` | `HomePage` | Hero section, animated neural network SVG, count-up stats, and page highlights |
| `/about` | `AboutPage` | AI overview, 1950–2022+ history timeline, 4-step workflow, and types of AI |
| `/tools` | `ToolsPage` | Filterable directory of AI tools (`All`, `Chat`, `Design & Image`, `Writing & Productivity`) |
| `/apps` | `ApplicationsPage` | Interactive industry cards (`Healthcare`, `Education`, `Business`, `Robotics`, `Transportation`, `Entertainment`) |
| `/ml` | `MachineLearningPage` | Tabbed ML guide including an interactive neural network input-weight slider demo |
| `/future` | `FuturePage` | Latest innovations, future opportunities, everyday AI, and responsible AI callout |
| `/contact` | `ContactPage` | Validated contact form connected to `POST /api/contact` |

## Backend API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check with uptime and SQLite record counts |
| `GET` | `/api/content/home` | Dynamic hero statistics |
| `GET` | `/api/content/about` | About AI timeline, steps, and types |
| `GET` | `/api/content/ml` | Machine Learning tab content |
| `GET` | `/api/content/future` | Future of AI cards and responsible AI callout |
| `GET` | `/api/tools` | List AI tools (supports `?category=chat\|image\|work`) |
| `POST` | `/api/tools` | Add a new AI tool to SQLite |
| `GET` | `/api/applications` | List AI industry applications |
| `GET` | `/api/search?q=...` | Full-site search across topics, tools, and applications |
| `POST` | `/api/contact` | Validate and persist a contact message to SQLite |
| `GET` | `/api/contact` | List recent contact submissions |

## Getting Started

### Prerequisites

- **Node.js v22.5+ / v24+** (uses built-in `node:sqlite`)
- **npm**

### 1. Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

> **Windows PowerShell note:** If PowerShell blocks `npm.ps1` due to script execution policy, use `npm.cmd` instead (e.g., `npm.cmd install`, `npm.cmd run dev`).

### 2. Environment Variables (Optional)

The backend runs with sensible defaults out of the box (`PORT=5000`, `CORS_ORIGIN=http://localhost:5173`, `DB_PATH=./data/aiworld.db`). To customize them, copy `backend/.env.example` to `backend/.env` and update as needed.

### 3. Run in Development

Open two terminals:

**Terminal 1 – Backend (`http://localhost:5000`):**
```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend (`http://localhost:5173`):**
```bash
cd frontend
npm run dev
```

Vite automatically proxies `/api/*` requests to `http://localhost:5000`.

### 4. Production Build

```bash
cd frontend
npm run build
```

When running the backend with `NODE_ENV=production`, Express will automatically serve the compiled static files from `frontend/dist` alongside the `/api` routes.
