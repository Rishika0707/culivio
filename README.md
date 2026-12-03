# CULIVO — recipe discovery platform

CULIVO is a bilingual (English/Hindi) recipe platform with VELVORIA, an AI cooking assistant. This repository is the runnable foundation: Next.js web app, Django REST API, PostgreSQL, Google OAuth-ready social authentication, recipe search, favourites, admin-approved AI recipe drafts, and tests.

## Stack
- Web: Next.js App Router, TypeScript, Tailwind CSS
- Android: React Native + Expo (separate app scaffold planned for Phase 2; shares the Django API)
- Backend: Python 3.12, Django 5.1, Django REST Framework
- Database: PostgreSQL 16
- AI: provider-agnostic API adapter (OpenAI-compatible endpoint), called only by Django
- Auth: Google OAuth integration point + email/password foundation; configure provider credentials before enabling Google sign-in
- Jobs: Celery/Redis-ready architecture (scheduled recipe ingestion is a later phase)

## Quick start (Docker)
1. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
2. Start services:
   ```bash
   docker compose up --build
   ```
3. In another terminal, run migrations and seed demo recipes:
   ```bash
   docker compose exec backend python manage.py migrate
   docker compose exec backend python manage.py seed_recipes
   docker compose exec backend python manage.py createsuperuser
   ```
4. Open:
   - Web: http://localhost:3000
   - API: http://localhost:8000/api/v1/
   - Django admin: http://localhost:8000/admin/

## Local development without Docker
Backend:
```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example ../.env
python manage.py migrate
python manage.py seed_recipes
python manage.py runserver
```
Frontend:
```bash
cd frontend/web
npm install
npm run dev
```

## Android scaffold
```bash
cd frontend/android
npm install
# Set EXPO_PUBLIC_API_BASE_URL to your machine's LAN IP when testing on a physical device.
npx expo start
```
Android emulator note: use `http://10.0.2.2:8000/api/v1` instead of `localhost` to reach the host machine.

## Tests
```bash
cd backend
pytest
```
Frontend:
```bash
cd frontend/web
npm install
npm test
```

## Project phases
- Phase 1 (this foundation): project structure, database models, public recipe API, search, favourites, AI draft workflow, admin moderation, web discovery UI, tests and Docker.
- Phase 2: native Android app (Expo), Google OAuth end-to-end, user onboarding and profile preferences.
- Phase 3: nutrition provider integration, verified nutrition calculation, YouTube Data API search and recipe detail experience.
- Phase 4: VELVORIA streaming chat, grounded recipe retrieval, safety and prompt evaluation.
- Phase 5: Celery scheduled discovery, source licensing/attribution workflow, analytics, production observability and deployment.

## Important product rules
- AI-created recipes are drafts and are never published without admin approval.
- Calories are estimates based on ingredient quantities and a nutrition data source; never fabricate precise nutrition values.
- Only ingest content you own, have licensed, or are permitted to use. Store attribution/source metadata.
- Keep AI keys on the Django server. Never expose them in the browser or Android bundle.
- Google OAuth requires configured client IDs, redirect URIs and provider setup. Do not ship with placeholder credentials.

See `docs/ARCHITECTURE.md` and `docs/API.md`.
