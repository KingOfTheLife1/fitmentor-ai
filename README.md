# FitMentor AI

Telegram-native fitness coaching app with:
- Node.js + TypeScript backend (Express + Telegram bot)
- React + TypeScript frontend (Vite, Telegram Mini App)
- PostgreSQL + Redis
- OpenAI-powered workout generation
- Telegram Stars payments

## Monorepo Structure

- `backend` - API, bot, AI, database
- `frontend` - Telegram Mini App
- `shared` - shared types and constants
- `deployment` - docker/nginx config

## Quick Start (Docker)

1. Copy `backend/.env.example` to `backend/.env` and fill values.
2. Run:

```bash
docker compose up --build
```

3. Services:
- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`
- Postgres: `localhost:5432`
- Redis: `localhost:6379`

## Development

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Security Notes

- Verify Telegram Mini App init data on backend (`webAppAuth` middleware).
- Keep all secrets in environment variables.
- Enforce rate limiting on bot and API routes.
- Validate all user input server-side.
