# Delivery roadmap

## Phase 1 — foundation (repository)
Runnable Docker development environment, recipe models/API, public search, seed command, admin moderation, starter web UI, tests and docs.

## Phase 2 — accounts and native Android
Google OAuth using a maintained provider integration, user profile/preferences, Expo app navigation, API client, secure token storage, bilingual navigation and parity tests.

## Phase 3 — recipe experience
Recipe detail pages, ingredients and step-by-step cooking mode, serving multiplier, favourites/collections UI, verified nutrition provider and YouTube tutorial discovery.

## Phase 4 — VELVORIA
Provider adapter, grounded retrieval from published recipes, structured recipe draft generation, chat persistence, moderation queue, rate limits, prompt-injection defenses and evaluation set.

## Phase 5 — growth features
Celery + Redis schedules, licensed source ingestion, admin review queue, meal planner, shopping lists, notifications, analytics and observability.

## Release gates
- No unreviewed AI recipe is public.
- Nutrition source and per-serving basis are visible.
- Authenticated resources enforce user ownership.
- Automated tests pass in CI.
- Production secrets and HTTPS configured.
- Backup restore and rollback rehearsed.
