# Database schema

Source of truth: `apps/backend/prisma/schema.prisma` (PostgreSQL, Prisma migrations).

## Entities (19, matching the brief)

Users, Roles, Permissions (+ RolePermission join), Customers, Services, ServiceCategories, Locations, PricingRules, Bookings, BookingItems, Enquiries, Quotations, Reviews, BlogPosts, BlogCategories, MediaAssets, ContactMessages, Notifications, AuditLogs.

## Key relationships

- Role 1-N User, Role N-N Permission
- Customer 1-N Booking / Enquiry / Quotation / Review
- Service 1-N PricingRule, BookingItem; Service N-1 ServiceCategory
- Booking 1-N BookingItem, Booking 0..1 Quotation, Booking N-1 User (technician), Booking N-1 Location
- BlogPost N-1 BlogCategory, N-1 User (author)
- AuditLog N-1 User

## Rules

- All timestamps stored as UTC, shown in Asia/Dubai.
- Money: `Decimal(10,2)` in AED. No prices are seeded; with no active PricingRule the estimator returns QUOTE_REQUIRED.
- `Quotation.isConfirmed` separates an estimate from a confirmed quotation.
- `Review.verified` + `isApproved`: only approved reviews are public. No seeded fake reviews.
- Indexes on booking status/date, customer phone/email, enquiry status/date, blog status/date, audit entity.
- Data minimisation: only name, phone, optional email and address are stored. No payment data.

## Seed plan (Phase 6)

Roles: SUPER_ADMIN, ADMIN, MANAGER, TECHNICIAN. Services and locations seeded from the brief with placeholder text. The initial admin user is created from environment variables, never hard-coded.

## Migrations

`apps/backend/prisma/migrations/20261205000000_init` was generated programmatically from the Prisma schema (the build sandbox could not download Prisma's migrate engine). Applied to a real PostgreSQL in `pnpm --filter @duct/backend test:e2e` (28 checks). In a normal environment run `pnpm --filter @duct/backend prisma migrate diff --from-migrations prisma/migrations --to-schema prisma/schema.prisma --exit-code` once to confirm there is no drift; if there is, run `prisma migrate dev` to create a corrective migration. Prisma 7 with the `pg` driver adapter is used (no query-engine binary).

## Migration 20261205120000_scheduling
Adds `Booking.durationMin` (default 120) and `Service.durationMin` (nullable). Written by hand; run `prisma migrate deploy` against a real database.

## Migration 20261205130000_customer_portal
Adds `CustomerAccount` and `CustomerRefreshToken`. Written by hand; run `prisma migrate deploy` against a real database.

## Migration 20261205140000_job_reports
Adds enum `PhotoKind`, tables `JobReport` and `JobPhoto`. Written by hand; run `prisma migrate deploy` against a real database.
