# Security Policy

## Reporting a Vulnerability
If you discover a security vulnerability in **EstateX**, please report it responsibly via email at `tirthgandhi154@gmail.com` instead of opening a public issue.

## Security Controls Implemented
- **Password Hashing:** `bcryptjs` with salt rounds (`10`).
- **JWT Handling:** Ephemeral CSPRNG fallback in development when `JWT_SECRET` is unset (no hardcoded string fallback).
- **Brute-Force Protection:** Per-account lockout after 3 failed attempts (`5-minute` cooldown) plus IP-based rate limiting on `/api/` and `/api/auth/*`.
- **Role Protection:** Public signup strictly whitelists `buyer` and `seller`; `admin` cannot be supplied by clients.
- **HTTP Hardening:** Helmet (`CSP`, `HSTS`, `X-Frame-Options`, `Referrer-Policy`) and allowlisted CORS origins.
- **TLS Verification:** Native SMTP client enforces `rejectUnauthorized: true`.

## Scope Note
Default demo accounts in `mockDb.js` and `seeder.js` are intended for **local development only** and auto-seeding is disabled when `NODE_ENV=production`.
