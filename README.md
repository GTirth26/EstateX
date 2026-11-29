# EstateX AI – Smart Luxury Real Estate & Sovereign Advisory Platform

[![React](https://img.shields.io/badge/React-19.2-blue?logo=react)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?logo=node.js)](https://nodejs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.1-646CFF?logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38BDF8?logo=tailwindcss)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Ready-47A248?logo=mongodb)](https://mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-purple.svg)](LICENSE)

> **EstateX AI** is an institutional-grade, responsive real estate web application built for high-net-worth investors, luxury homebuyers, and private wealth client advisors across global gateway hubs including **Mumbai**, **London**, **Dubai**, **New York**, **Ahmedabad (GIFT City)**, and **Singapore**.

---

## 🌟 Key Platform Highlights

### 1. 🛡️ Advanced Authentication & Brute-Force Lockout Security
- **Mandatory User ID Validation:** Password field remains securely locked and disabled until a verified User ID or Email Address is entered.
- **3-Attempt Lockout Cooldown:** 3 consecutive incorrect password attempts strictly triggers an automated **5-minute security cooldown (`300s`)**.
- **Per-User Isolation:** Lockout state is isolated specifically to the targeted User ID. Other accounts remain unaffected.
- **Real-Time Countdown Clock:** Second-by-second countdown timer (`04:59`...) prevents unauthorized attempts during cooldown.
- **Sovereign Loading Screen:** Smooth animated luxury transition screen (`User Login` ➔ `Dual-Orbit Loader` ➔ `Home Screen`).

### 2. 🏛️ Global Luxury Real Estate Engine
- **Curated Gateway Portfolios:** High-resolution architectural photography across 11+ verified luxury penthouses, waterfront villas, and bespoke estates.
- **Live Multi-Currency Settlement:** Real-time localized pricing toggle across **₹ INR**, **$ USD**, **€ EUR**, **£ GBP**, and **د.إ AED**.
- **Interactive Search & Spatial Filters:** Filter estates by location, target budget, bedroom capacity, and property classification.

### 3. 📊 Market Intelligence Reports Hub (`/reports`)
- Comprehensive market reports covering 6 global gateway metropolises.
- Average Price/Sq.Ft, YoY capital appreciation indexes, net rental yields, and institutional HNW inflows.
- Dynamic **"Download Brief Dossier"** executive summary generators.

### 4. 🛎️ Concierge Help & Support Center (`/help`)
- Searchable knowledge base across Acquisitions, Listing Estates, AI Advisor, Financing & Escrow, and Legal & Tax structuring.
- Interactive support ticket dispatch generating persistent tracking reference IDs (`HD-XXXXXX`).
- 24/7 Escrow hotline and WhatsApp Concierge integration.

### 5. 📱 Universal Zero-Break Responsive Architecture
- Verified across **320px, 375px, 390px, 430px, 768px, 1024px, 1280px, 1440px, and 1920px**.
- Guaranteed zero horizontal overflow (`hasOverflow: false`) on all mobile, tablet, and widescreen devices.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** React 19, Vite 8, React Router v7, Tailwind CSS, Framer Motion, Lucide & React Icons.
- **Backend:** Node.js, Express.js, MongoDB (Mongoose) + Dual-mode in-memory MockDB fallback.
- **Security:** JWT authentication, Bcrypt password hashing, rate limiting, and role-based access control (RBAC).
- **Testing:** Automated regression test suite (`tests/verify-all.js`) & Playwright E2E browser automation.

---

## 🚀 Local Development Setup

### 1. Clone the repository
```bash
git clone https://github.com/GTirth26/EstateX.git
cd EstateX
```

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
# Server running at http://localhost:5000
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
# Frontend live at http://localhost:5173
```

### 4. Run Automated Tests
```bash
cd ../backend
npm test
# Runs 15/15 comprehensive security & data integrity checks
```

---

## 👤 Author & Credits

- **Author:** [Tirth Gandhi (GTirth26)](https://github.com/GTirth26)
- **Repository:** [https://github.com/GTirth26/EstateX](https://github.com/GTirth26/EstateX)
- **Project:** EstateX AI Smart Real Estate Platform
