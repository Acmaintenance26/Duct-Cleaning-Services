# Deployment plan (executed in Phase 11)

Three independent deployables.

| Part | Host (suggested) | Notes |
|------|------------------|-------|
| Frontend | Vercel | `NEXT_PUBLIC_*` only, ISR, image optimisation |
| Admin | Vercel (separate project, noindex, separate domain/subdomain) | |
| Backend API | Railway / Render / Fly (Docker) | Env secrets, health check `/api/v1/health`, run `prisma migrate deploy` on release |
| PostgreSQL | Managed (Neon / Supabase / Railway) | Daily backups, point-in-time restore if offered |
| Redis | Managed (Upstash / Railway) | Only if queue is enabled |
| Media | Cloudflare R2 + CDN | GLB with long cache headers |

Checklist: HTTPS everywhere, CORS allow-list of exact origins, no demo credentials, secrets rotated from dev values, monitoring (Sentry + uptime check), production logging without PII, backup restore test.

Local dev: `cp .env.example .env`, fill values, `pnpm db:up`, `pnpm db:migrate`, then the three `dev:*` scripts.
