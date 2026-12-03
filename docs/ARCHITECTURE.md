# Architecture decisions

## Applications
- `frontend/web`: Next.js App Router + TypeScript.
- `frontend/android` will be an Expo/React Native app in Phase 2. It consumes the same `/api/v1` endpoints; it is not a WebView wrapper.
- `backend`: Django REST API is the source of truth for identity, recipe data, permissions and AI orchestration.

## Domain boundaries
- Recipes own canonical dish content, localized title/description/instructions, ingredient quantities, cuisine/region, diet and moderation status.
- Favorites and collections are user-owned resources.
- VELVORIA is a backend service boundary. Provider credentials stay server-side; model output is validated into a recipe draft schema before it can be saved.
- Nutrition values must be derived from ingredient-level nutrition records or a trusted nutrition provider. Seed values are demo placeholders and must be replaced before public nutrition claims.
- Video links should be matched using YouTube Data API and stored with title, channel, URL, language and match confidence.

## Localization
Store localized fields explicitly for English and Hindi in the initial schema. Use Django language support and Next.js locale routing when the bilingual UI phase is implemented. Keep regional names transliterated only where useful; preserve native Hindi text.

## Moderation
AI-generated recipe status begins as `draft`. Only an authorized admin can approve and publish. Log source attribution and review metadata before production ingestion is enabled.

## Security
- Use HTTPS, secure cookies or short-lived access tokens, refresh-token rotation, CSRF protection where cookie auth is used, and rate limits.
- Never put AI or Google client secrets in frontend variables.
- Enforce ownership in every favourite/collection queryset.
- Add audit logs for recipe publication and moderation.
- Add image upload validation and malware scanning before accepting user uploads.
