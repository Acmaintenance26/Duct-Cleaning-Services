# Gap analysis: Master Command (21 parts) vs what is built

Status: DONE = built and tested. PARTIAL = some built. MISSING = not built. EXTERNAL = needs business data, credentials or approvals.

| Part | Requirement | Status | Notes |
|---|---|---|---|
| 1 | Market research (20 competitors, personas, keywords) | MISSING | Needs live research. Only the business site was read. Do not invent competitor data. |
| 2 | Brand identity (logo concepts, guidelines, Arabic messaging) | PARTIAL | Palette/typography in design system; supplied 32px logo used. Guidelines doc and Arabic messaging missing. |
| 3 | Design system | PARTIAL | /design-system page + ui components. Dashboard/charts/modals/notifications/technician components missing. |
| 4 | 3D (8 experiences) | PARTIAL | 6 built (HVAC, dirty/clean, process, residential, commercial, equipment). UPDATE: airflow visualisation and component explorer (hotspots, descriptions, camera fly-to) now built. Still missing: full cinematic transitions on every scene. |
| 5 | Frontend pages | PARTIAL | Built: home, about, contact, pricing, process, blog, services (+detail), areas (+detail), booking, 3d, legal. UPDATE: Reviews, Gallery (honest empty state) and FAQ pages now built. Customer portal PARTIAL: register/login/link booking/bookings/quotations built and tested; invoices, job reports, photos, warranty, properties, AMC pending their modules. Motion library not used. |
| 6 | Backend (NestJS/Prisma) | PARTIAL | Auth, users, customers, services, pricing, quotes, bookings, reviews, media, notifications, audit, health. MISSING: payments, scheduling/technicians, CRM, invoices, AMC, reports/analytics, CMS pages, Redis, API versioning beyond /v1. |
| 7 | Booking engine | PARTIAL | Built: real availability slots, slot picker, technician assignment, conflict prevention (409), customer reschedule/cancel, service duration. Still MISSING: per-technician working hours/time off, technician notifications, payment step. |
| 8 | Technician portal | MISSING | No technician models, app, photos, checklist, signature, reports. |
| 9 | B2B portal | MISSING | No organisations, tenant isolation, properties/units, bulk booking. |
| 10 | Admin + CRM | PARTIAL | Admin: dashboard, bookings, enquiries, customers, services, pricing, reviews, blog, users, audit. MISSING: lead assignment, follow-up reminders, communication history, technician/AMC/invoice/location/media/settings management, charts, manager/sales role views. |
| 11 | Quotation engine | PARTIAL | Rule-based pricing, QUOTE_REQUIRED when no rule. MISSING: rooms/HVAC/outlets inputs, photo upload + AI assist (future). |
| 12 | Payments | MISSING (EXTERNAL) | Architecture only to be prepared; live needs Stripe/Tabby credentials and UAE compliance. |
| 13 | AMC | MISSING | No plans/subscriptions/renewals. Needs business-approved plan details. |
| 14 | WhatsApp/automation | PARTIAL | Notification service (email/log) + WhatsApp click-to-chat links. MISSING: WhatsApp Business API integration points, templates, reminders. EXTERNAL credentials. |
| 15 | English + Arabic RTL | MISSING | English only. Needs reviewed Arabic copy. |
| 16 | CMS | PARTIAL | Blog + services editing in admin. MISSING: pages, FAQs, media library UI, scheduling, editorial workflow. |
| 17 | SEO/AEO/GEO | PARTIAL | JSON-LD, sitemap, robots, canonicals, llms.txt, breadcrumbs, SSR. MISSING: Arabic SEO, GA4/GTM/Clarity/Search Console hooks, keyword research doc. |
| 18 | Security/compliance | PARTIAL | argon2, JWT+refresh, RBAC, throttling, helmet, zod validation, audit log. MISSING: Turnstile UI, secure file upload, PDPL review doc, formal security test, backup procedure. |
| 19 | QA | PARTIAL | Unit 30 + DB e2e 28 + full-stack e2e 19. MISSING: Lighthouse, accessibility audit, load test, payment/WhatsApp/RTL/portal tests. |
| 20 | Deployment | PARTIAL | Dockerfiles, CI, docs; frontend live on Vercel. MISSING: backend/DB/admin hosting, monitoring, error tracking, backup/recovery doc, staging env. |
| 21 | Staged process | NOTE | Master command says Stage 1 only then wait; user later chose to build everything without stopping. |

## Suggested order to close gaps
1. Quick wins: Reviews, Gallery, FAQ pages; airflow + component-explorer 3D; brand guidelines doc; GA4/GTM/Clarity hooks.
2. Backend scheduling: technicians, availability slots, reschedule/cancel, conflict prevention.
3. Customer portal, then technician portal, then B2B (organisations, tenant isolation).
4. Invoices, AMC, CRM follow-ups, reports.
5. Arabic/RTL (needs reviewed Arabic copy from the business).
6. Payments and WhatsApp integration points (disabled until credentials).
7. Research deliverables (Part 1), security test, Lighthouse, load test.
