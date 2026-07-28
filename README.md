# MediBook

Book a doctor appointment in seconds

**Live:** https://medibook-doctors.onrender.com

## Tools & Technologies

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite |
| Routing | React Router |
| Backend | Node.js + Express |
| Database | PostgreSQL (Neon serverless) |
| Auth | Better Auth (email + password) |
| Hosting | Render (single web service) |

## Architecture

```mermaid
flowchart TB
    Browser["Browser (React SPA)"]

    subgraph Render["Render — single Node process"]
        Express["Express server"]
        Static["Built React static files (dist/)"]
        AuthMw["Better Auth (/api/auth/*)"]
        API["REST API (/api/doctors, /api/bookings)"]
    end

    Neon[("Neon Postgres\ndoctors, bookings, user, session")]

    Browser -->|HTTPS| Express
    Express --> Static
    Express --> AuthMw
    Express --> API
    AuthMw --> Neon
    API --> Neon
```

One Express process serves the REST API, the Better Auth endpoints, and the built frontend static files — a single deployable artifact, no separate frontend server in production.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in:
   - `DATABASE_URL` — your Postgres (Neon) connection string.
   - `BETTER_AUTH_SECRET` — generate with `npx @better-auth/cli secret`.
   - `BETTER_AUTH_URL` — the public URL the app is served from (`http://localhost:3001` for local dev).

3. Create all tables and seed doctors, **in this order** (Better Auth's `user` table must exist before `bookings` can reference it):

   ```bash
   npm run migrate
   ```

## Run it locally (dev)

```bash
npm run dev
```

Runs Express (3001) and Vite (5173, hot reload) together; Vite proxies `/api/*` (including `/api/auth/*`) to Express so session cookies behave like production.

## Run it as a single production artifact

```bash
npm run build
npm start
```

One Node process serves the REST API, auth endpoints, and the built frontend, all on `PORT` (default 3001). Deploy this as a single web service (Render, Railway, Fly.io, a container, a VM — anything that runs one Node process).

## What you can test

- **Sign up / Sign in** — email + password via Better Auth.
- **Find a doctor** — browsable without an account.
- **Doctor detail** — anyone can see availability; booking requires signing in.
- **My Bookings** (protected route) — only your own bookings; cancel is ownership-checked server-side.

Double-booking is prevented at the database level via a unique constraint on `(resource_id, date_key, slot)`.

## Not built yet

- OAuth/social sign-in, email verification, password reset.
- Roles/admin, capacity beyond one booking per slot.
