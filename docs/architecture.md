# Architecture (Phase 1)

## 1. Decisions

| Area | Choice | Why |
|------|--------|-----|
| Monorepo | pnpm workspaces | Shared types/validation, independent deploys |
| Frontend | Next.js (App Router) + TypeScript + Tailwind | SSR/SSG for SEO, great Core Web Vitals |
| 3D | three + @react-three/fiber + drei | Real interactive 3D, React-friendly, lazy-loadable |
| Animation | Framer Motion (UI), GSAP only for scroll-driven 3D timeline | Avoid two libraries doing the same job |
| Backend | NestJS + TypeScript | Modules, guards, DI, built-in OpenAPI |
| DB | PostgreSQL + Prisma | Relational data, typed queries, migrations |
| Cache/jobs | Redis + BullMQ | Email/WhatsApp notification queue, rate-limit store. Introduced in Phase 8 only if needed |
| Validation | Zod schemas in `packages/validation`, shared by frontend and backend | One source of truth |
| Admin | Separate Next.js app (`apps/admin`) | Different auth, no public SEO, no 3D bundle |
| Auth | JWT access (15 min) + refresh token (httpOnly cookie, rotating), Argon2 hashing | Secure and stateless API |
| Media | S3-compatible object storage + CDN (Cloudflare R2 suggested) | Cheap, fast GLB delivery |
| Timezone | Store UTC, display Asia/Dubai | Consistency |

Note: the original brief lists the admin as part of the backend. It is a **third app** (`apps/admin`) so that the public site never ships admin code.

## 2. System diagram

```
Visitor -> Next.js frontend (Vercel, SSR/SSG, 3D lazy-loaded) --\
                                                                 +--> NestJS API (/api) --> PostgreSQL
Admin staff -> Next.js admin (separate deploy) -----------------/            |--> Redis (queue, cache)
                                                                              |--> Email / WhatsApp provider
                                                                              |--> Object storage + CDN (media, GLB)
```

Frontend never touches the database. All secrets live only in the backend environment.

## 3. Repository layout

```
apps/frontend   public site + 3D scenes (src/three, src/sections)
apps/admin      admin dashboard
apps/backend    NestJS API + prisma/
packages/shared-types   DTO and enum types
packages/validation     Zod schemas
packages/shared-config  tsconfig / eslint presets
docs/
```

Backend modules: auth, users/roles, customers, services, locations, pricing, quotes, enquiries, bookings, reviews, blog, media, notifications, audit, analytics, health.

## 4. Frontend rendering strategy

- Static (SSG + ISR): home, service pages, area pages, blog, about, legal.
- SSR/client: booking, estimator (client component calling API).
- 3D scenes: `next/dynamic` with `ssr:false`, mounted only when scrolled into view (IntersectionObserver), each with a poster image fallback.
- Hero must have a good LCP without waiting for WebGL: poster image/CSS first, 3D hydrates after idle.
- Device tiers: low-end/mobile get reduced geometry, no shadows, capped DPR (1.5), `frameloop="demand"` where animation is not needed. `prefers-reduced-motion` disables auto-animation.
- GLB: Draco + meshopt compressed, target under 1.5 MB per scene on mobile. Models are authored procedurally first (ducts are simple extrusions) and replaced by Blender GLB where realism requires.

## 5. 3D scene plan (Phase 4)

| # | Scene | Approach |
|---|-------|----------|
| 1 | Full HVAC system | Procedural ducts + AHU GLB, clickable parts, airflow particles |
| 2 | Dirty vs clean | Same geometry, two materials, shader mask driven by slider |
| 3 | Cleaning process | 8-step timeline, camera path per step |
| 4 | Residential | Villa cutaway, room picking, duct route highlight |
| 5 | Commercial | Ceiling plenum and rooftop units |
| 6 | Equipment | Turntable viewer. Needs real product list from client |

Contamination visuals are labelled illustrative.

## 6. Security

Argon2id, RBAC guards on every admin route, Zod validation on all input, Helmet, rate limiting (stricter on login, enquiry, booking), CORS allow-list, CSRF protection for cookie-based refresh, audit log on admin writes, secrets via environment only, Cloudflare Turnstile (or similar) on public forms to stop spam.

## 7. Business rules from the brief

- No invented prices: pricing engine returns `{ mode: "QUOTE_REQUIRED" }` when no active rules exist, UI shows "Request a customised quotation."
- Estimates and confirmed quotations are separate states (`Quotation.status`).
- No fake reviews: reviews have `source` and `verified`; only approved ones are shown.
- Missing business data uses `CONFIG_PLACEHOLDER` values.

## 8. Open questions for the client

1. Business name, logo, brand fonts, phone, WhatsApp number, trade licence number
2. Final service list (kitchen exhaust offered?)
3. Real price rules or "quote only"
4. Arabic version needed? (affects i18n and RTL from day one)
5. Online payment now or later? (schema leaves room, not built)
6. Email provider and WhatsApp approach (click-to-chat link vs WhatsApp Business API)
7. Hosting accounts and domain
