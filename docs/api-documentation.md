# API design (v1)

Base path `/api/v1`. JSON. OpenAPI served at `/api/docs` (Swagger, generated from NestJS decorators in Phase 6). Errors use one shape: `{ statusCode, error, message, details? }`. Lists are paginated: `?page=1&limit=20` returning `{ data, meta: { page, limit, total } }`.

## Public

| Method | Path | Purpose |
|--------|------|---------|
| GET | /services | Active services |
| GET | /services/:slug | Service detail, FAQ, SEO |
| GET | /locations, /locations/:slug | Service areas |
| GET | /pricing/rules | Public pricing config (only if estimates enabled) |
| POST | /quotes/estimate | Returns estimate or `QUOTE_REQUIRED` |
| POST | /enquiries | Create enquiry (rate limited, Turnstile) |
| POST | /bookings | Create booking, returns reference (status PENDING) |
| GET | /reviews | Approved reviews |
| GET | /blog, /blog/:slug | Published posts |
| POST | /contact | Contact message |
| GET | /health | Liveness |

## Auth

| Method | Path |
|--------|------|
| POST | /auth/login |
| POST | /auth/refresh |
| POST | /auth/logout |
| GET | /auth/me |

## Admin (JWT + role guard)

| Resource | Endpoints |
|----------|-----------|
| Dashboard | GET /admin/dashboard |
| Bookings | GET /admin/bookings (search, status, date, service filters), GET/PATCH /admin/bookings/:id, POST /admin/bookings/:id/assign |
| Customers | GET /admin/customers, GET /admin/customers/:id |
| Enquiries | GET /admin/enquiries, PATCH /admin/enquiries/:id |
| Quotations | GET/POST /admin/quotations, PATCH /admin/quotations/:id |
| Services | POST /admin/services, PATCH/DELETE /admin/services/:id |
| Pricing | GET/POST /admin/pricing, PATCH /admin/pricing/:id |
| Locations | POST /admin/locations, PATCH /admin/locations/:id |
| Reviews | GET /admin/reviews, PATCH /admin/reviews/:id (approve) |
| Blog | POST /admin/blog, PATCH/DELETE /admin/blog/:id |
| Media | POST /admin/media (signed upload), DELETE /admin/media/:id |
| Users | GET/POST /admin/users, PATCH /admin/users/:id (SUPER_ADMIN) |
| Audit | GET /admin/audit-logs |

## Permissions matrix

| Role | Access |
|------|--------|
| SUPER_ADMIN | Everything incl. users |
| ADMIN | Everything except users |
| MANAGER | Bookings, customers, enquiries, quotations, reviews |
| TECHNICIAN | Own assigned bookings (read, status update) |

## Estimate response

```json
{ "mode": "ESTIMATE", "currency": "AED", "lineItems": [], "total": 0, "disclaimer": "Estimate only, not a confirmed quotation." }
```
or `{ "mode": "QUOTE_REQUIRED", "message": "Request a customised quotation." }` when no active rules exist.
