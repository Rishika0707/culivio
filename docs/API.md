# API contract (v1)

Base URL: `/api/v1/`

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `health/` | Health check | Public |
| GET | `recipes/` | Published recipes; supports `q`, `cuisine`, `region`, `category`, `diet`, `max_calories` | Public |
| GET | `recipes/{slug}/` | Published recipe detail | Public |
| GET/POST | `favorites/` | List/add current user's favourites | Authenticated |
| DELETE | `favorites/{id}/` | Remove own favourite | Authenticated |
| GET/POST | `collections/` | List/create own collections | Authenticated |
| POST | `admin/ai-drafts/` | Save an AI recipe draft | Admin |

Recipe list responses use DRF pagination: `{ "count": n, "next": url|null, "previous": url|null, "results": [] }`.

Authentication endpoints and Google OAuth callback are intentionally not enabled until provider credentials, redirect URIs and token/session strategy are configured. The Django admin provides the initial moderation surface.
