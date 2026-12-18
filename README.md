# BD7WIN — Sports & Business Management Platform

A Bengali-first, responsive sports information website with an Express API and an API-key-protected content admin area.

## Scope
- Sports news and editorial content
- Public fixture information
- Admin summary and article publishing/deletion API
- Responsive React interface
- No betting, wagering, deposits, payouts, or gambling features

## Requirements
- Node.js 18+
- npm

## Run locally
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`
3. Set a long random `ADMIN_API_KEY` in `.env`
4. Start both apps: `npm run dev`
5. Open `http://localhost:5173`

API runs on port 4000. In production, build the frontend with `npm run build` and serve the `dist` directory using a static host or reverse proxy.

## API
- `GET /api/health`
- `GET /api/articles`
- `GET /api/fixtures`
- `GET /api/admin/summary` (Bearer admin key)
- `POST /api/admin/articles` (Bearer admin key)
- `DELETE /api/admin/articles/:id` (Bearer admin key)

## Production hardening
The starter stores content in memory, so data resets on restart. Before production, connect a persistent database, use managed identity/authentication, configure HTTPS and exact CORS origins, rotate secrets, add audit logs and backups, and add tests/monitoring. Never commit `.env` or expose the admin key in client code.
