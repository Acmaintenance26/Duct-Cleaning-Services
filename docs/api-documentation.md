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

## Scheduling (public)
- `GET /availability?date=YYYY-MM-DD&serviceSlug=` returns real slots. A slot appears only when at least one active technician is free (CONFIRMED/ASSIGNED/IN_PROGRESS bookings block time; PENDING requests do not). With no technicians configured it returns `slots: []` and `reason: NO_TECHNICIANS_CONFIGURED`. Nothing is simulated.
- `POST /bookings` rejects (409) a time that is not an available slot when technicians exist. With no technicians it is accepted as a plain request.
- `POST /bookings/:reference/cancel` and `POST /bookings/:reference/reschedule` need the booking reference AND the phone used to book. A wrong phone returns 404, the same as an unknown reference. A reschedule returns the booking to PENDING and releases the technician.
- Admin `PATCH /admin/bookings/:id` assigns technicians and changes times inside a serializable transaction. Overlapping a technician's booking returns 409.
- Hours are configured with `BOOKING_OPEN_HOUR`, `BOOKING_CLOSE_HOUR`, `BOOKING_STEP_MIN`, `BOOKING_DEFAULT_DURATION_MIN` (Asia/Dubai). The business must confirm its real hours.

## Customer portal (`/api/v1/portal`)
Separate from staff auth. Customer access tokens are signed with a different secret (`JWT_ACCESS_SECRET` + ":customer"), so a customer token is rejected by every staff endpoint and the reverse. Refresh uses a rotating httpOnly cookie `duct_cref` scoped to `/api/v1/portal/auth`.
- `POST /portal/auth/register | login | refresh | logout`
- `GET /portal/me`, `GET /portal/bookings`, `GET /portal/quotations`
- `POST /portal/link-booking {reference, phone}`: an account sees bookings only after proving ownership with a booking reference AND the phone used. Registering an email alone never exposes anyone's data. A booking already linked to another account returns 409.
- The customer id always comes from the account, never from the request. Internal notes and customer ids are never returned. An unconfirmed estimate is never presented as a confirmed price.
- Not yet available in the portal (modules not built): invoices, job reports, service photos, warranty records, AMC contracts, property records.

## Technician (`/api/v1/tech`, roles TECHNICIAN/ADMIN/MANAGER/SUPER_ADMIN)
Technicians only see jobs assigned to them (others return 404).
- `GET /tech/jobs?date=`, `GET /tech/jobs/:id`
- `POST /tech/jobs/:id/start`
- `PUT /tech/jobs/:id/report` (checklist ticks by label, work notes, sign-off name; labels cannot be injected)
- `POST /tech/jobs/:id/photos?kind=BEFORE|AFTER` (multipart `file`; JPEG/PNG/WebP detected by magic bytes, max 5 MB, random stored names)
- `GET /tech/jobs/:id/photos/:photoId`
- `POST /tech/jobs/:id/complete` requires every checklist item done and at least one BEFORE and one AFTER photo.
- Customer side: `GET /portal/bookings/:reference/report` and `GET /portal/photos/:photoId`, only for the customer's own COMPLETED bookings. The report carries no warranty claim.
- Storage is local disk (`UPLOAD_DIR`); use object storage in production.
