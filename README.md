# ArenaPulse BD — Sports Information Platform

ArenaPulse BD is a Bengali-first, responsive sports information website for cricket, football and other sports.

## Features
- Responsive home page and sports news cards
- News and editorial content in Bengali
- Published fixture information (no fabricated live scores)
- Admin dashboard protected by a server-side API key
- Express REST API and React/Vite frontend
- No betting, wagering, deposits, payouts, gambling or cash-prize mechanics

## Requirements
- Node.js 18+
- npm

## Run locally
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env`
3. Set a long random `ADMIN_API_KEY` in `.env`
4. Start both apps: `npm run dev`
5. Open `http://localhost:5173`

API runs on port 4000.

## API
- `GET /api/health`
- `GET /api/articles`
- `GET /api/fixtures`
- `GET /api/admin/summary` (Bearer admin key)
- `POST /api/admin/articles` (Bearer admin key)
- `DELETE /api/admin/articles/:id` (Bearer admin key)

## Production hardening
The starter stores content in memory, so data resets on restart. Before production, connect a persistent database, use managed identity/authentication, configure HTTPS and exact CORS origins, rotate secrets, add audit logs and backups, and add tests/monitoring. Never commit `.env` or expose the admin key in client code.
