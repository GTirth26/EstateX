# EstateX AI — Real Estate Web Application

A full-stack real estate discovery and administration platform built with **React 19**, **Vite 8**, **Tailwind CSS**, **Node.js**, **Express**, and **MongoDB** (with an in-memory mock database fallback for local development).

---

## Overview & Problem Statement

Property buyers, sellers, and administrators often need a single responsive web interface to browse curated listings, submit inquiries, manage inventory, and enforce account security without setting up complex cloud infrastructure. EstateX AI provides a local-first full-stack architecture with dual MongoDB / MockDB support and hardened authentication middleware.

## Key Features

- **Property Discovery & Filtering:** Browse listings with search, budget, location, and classification filters (`frontend/src/pages/Properties.jsx`).
- **Market Reports & Help Center:** Static/interactive city market overview (`/reports`) and concierge FAQ/ticket UI (`/help`).
- **Multi-Currency Display:** Client-side price toggling across INR, USD, EUR, GBP, and AED.
- **Hardened Authentication:**
  - `bcryptjs` password hashing.
  - Per-account brute-force lockout (`3` failed attempts → `5-minute` cooldown) plus IP rate limiting on `/api/` and `/api/auth/*`.
  - Ephemeral CSPRNG JWT secret fallback when `JWT_SECRET` is unset (no hardcoded string fallback).
  - Public signup whitelists `buyer` and `seller` roles only (`admin` cannot be self-assigned).
  - Helmet security headers (`CSP`, `HSTS`, `X-Frame-Options`, `Referrer-Policy`) and allowlisted CORS origins.
  - TLS certificate verification enabled (`rejectUnauthorized: true`) on the native SMTP client.
- **Admin Dashboard:** Listing management and activity log view for authenticated administrators.

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS, Framer Motion, React Icons |
| **Backend** | Node.js (ESM), Express 4, Mongoose 8 (optional MongoDB), `bcryptjs`, `jsonwebtoken`, `helmet`, `express-rate-limit` |
| **Testing & CI** | Node.js built-in `assert` suite (`backend/tests/verify-all.js`), GitHub Actions (`ci.yml` + `deploy.yml`) |

## Folder Structure

```text
EstateX/
├── frontend/               # React 19 + Vite 8 + Tailwind CSS UI
│   └── src/
│       ├── contexts/       # AuthContext
│       ├── pages/          # Home, Properties, Login, Register, AdminDashboard, Reports, Help
│       └── utils/          # Client helpers & mock property data
├── backend/                # Node.js + Express REST API
│   ├── src/
│   │   ├── config/         # DB connection & ephemeral/env JWT secret helper
│   │   ├── controllers/    # Auth, properties, AI, newsletter controllers
│   │   ├── middleware/     # JWT protect & role-based authorize middleware
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Express routes
│   │   ├── services/       # Native TLS SMTP OTP service
│   │   └── utils/          # MockDB fallback & seed data
│   └── tests/
│       └── verify-all.js   # Automated auth/security verification tests
├── other/                  # Architecture diagrams & local launcher scripts
├── .github/                # CI tests/build, GitHub Pages deploy & Dependabot
├── SECURITY.md
└── LICENSE
```

## Installation & Execution

### 1. Clone
```bash
git clone https://github.com/GTirth26/EstateX.git
cd EstateX
```

### 2. Backend Setup & Run
```bash
cd backend
npm install
# Optional: configure backend/.env from .env.example (MONGODB_URI, JWT_SECRET, ALLOWED_ORIGINS, SMTP_*)
npm start
# Runs at http://localhost:5000 (health check: /api/status)
```

### 3. Frontend Setup & Run
```bash
cd ../frontend
npm install
npm run dev
# Runs at http://localhost:5173
```

### 4. Run Tests & Production Build
```bash
cd ../backend
npm test

cd ../frontend
npm run build
```

## Known Limitations

- The default frontend API base URL targets `http://localhost:5000/api` (configure an environment variable or deployed backend URL for live full-stack hosting).
- In-memory `mockDb` and `securityLockoutTracker` reset when the Node process restarts.
- `other/*.docx` documents are excluded from version control to protect personal/academic information.

## Future Improvements

- Externalize frontend API base URL via `VITE_API_URL`.
- Persist rate-limit and lockout telemetry in Redis for multi-instance deployments.
- Add automated Playwright end-to-end tests in CI.

## License

MIT License — see [LICENSE](LICENSE).
