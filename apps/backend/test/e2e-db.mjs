// Starts a throwaway embedded Postgres, applies the init migration, seeds, boots the API and exercises real endpoints.
import EmbeddedPostgres from "embedded-postgres";
import { spawn, execSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import pg from "pg";

const PORT_DB = 54329, PORT_API = 4100;
const dataDir = "/tmp/duct-e2e-pgdata";
rmSync(dataDir, { recursive: true, force: true });
const server = new EmbeddedPostgres({ databaseDir: dataDir, user: "duct", password: "ductpw", port: PORT_DB, persistent: false });
let api;
const results = [];
const check = (name, ok, extra = "") => { results.push(ok); console.log(ok ? "PASS" : "FAIL", name, extra); };

try {
  await server.initialise();
  await server.start();
  await server.createDatabase("duct");
  const url = `postgresql://duct:ductpw@localhost:${PORT_DB}/duct`;
  const c = new pg.Client({ connectionString: url });
  await c.connect();
  await c.query(readFileSync(new URL("../prisma/migrations/20261205000000_init/migration.sql", import.meta.url), "utf8"));
  await c.query(readFileSync(new URL("../prisma/migrations/20261205120000_scheduling/migration.sql", import.meta.url), "utf8"));
  await c.query(readFileSync(new URL("../prisma/migrations/20261205130000_customer_portal/migration.sql", import.meta.url), "utf8"));
  await c.query(readFileSync(new URL("../prisma/migrations/20261205140000_job_reports/migration.sql", import.meta.url), "utf8"));
  const t = await c.query("select count(*)::int n from information_schema.tables where table_schema='public'");
  check("migration creates tables", t.rows[0].n === 25, `tables=${t.rows[0].n}`);
  await c.end();

  const env = { ...process.env, UPLOAD_DIR: "/tmp/duct-e2e-uploads", DATABASE_URL: url, JWT_ACCESS_SECRET: "e2e-secret-e2e-secret-e2e-secret", ADMIN_EMAIL: "admin@example.test", ADMIN_PASSWORD: "E2e-Password-12345", PORT: String(PORT_API), CORS_ORIGINS: "http://localhost:3000", NODE_ENV: "development" };
  execSync("npx ts-node prisma/seed.ts", { env, stdio: "inherit" });
  api = spawn("node", ["dist/src/main.js"], { env, stdio: ["ignore", "pipe", "pipe"] });
  let log = "";
  api.stdout.on("data", (d) => (log += d)); api.stderr.on("data", (d) => (log += d));
  for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://localhost:${PORT_API}/api/v1/health`); if (r.ok) break; } catch {} await new Promise((r) => setTimeout(r, 500)); }

  const B = `http://localhost:${PORT_API}/api/v1`;
  const j = async (path, init = {}) => { const r = await fetch(B + path, { ...init, headers: { "content-type": "application/json", ...(init.headers || {}) } }); let body = null; try { body = await r.json(); } catch {} return { status: r.status, body, headers: r.headers }; };

  let r = await j("/health"); check("health", r.status === 200);
  r = await j("/services"); check("public services (seeded, unconfirmed hidden)", r.status === 200 && r.body.length === 5, `n=${r.body?.length}`);
  r = await j("/services/kitchen-exhaust-duct-cleaning"); check("unconfirmed service not public", r.status === 404);
  r = await j("/locations"); check("locations", r.body.length === 8);
  r = await j("/reviews"); check("no fake reviews seeded", Array.isArray(r.body) && r.body.length === 0);
  r = await j("/quotes/estimate", { method: "POST", body: JSON.stringify({ serviceSlug: "duct-cleaning-dubai", propertyType: "VILLA", vents: 6, systems: 1, addOnIds: [] }) });
  check("estimate with no pricing rules => QUOTE_REQUIRED", r.body?.mode === "QUOTE_REQUIRED", JSON.stringify(r.body));
  r = await j("/admin/dashboard"); check("admin requires auth", r.status === 401);
  r = await j("/auth/login", { method: "POST", body: JSON.stringify({ email: "admin@example.test", password: "wrong-password-123" }) }); check("bad login rejected", r.status === 401);
  r = await j("/auth/login", { method: "POST", body: JSON.stringify({ email: "admin@example.test", password: "E2e-Password-12345" }) });
  check("login ok", r.status === 200 && !!r.body.accessToken);
  const token = r.body.accessToken;
  const cookie = (r.headers.get("set-cookie") || "").split(";")[0];
  check("refresh cookie is httpOnly", /httponly/i.test(r.headers.get("set-cookie") || ""));
  const A = { authorization: `Bearer ${token}` };
  r = await j("/admin/dashboard", { headers: A }); check("dashboard", r.status === 200 && r.body.totals.total === 0 && r.body.revenue === null);
  r = await j("/auth/refresh", { method: "POST", headers: { cookie } }); check("refresh rotates token", r.status === 200 && !!r.body.accessToken);
  r = await j("/auth/refresh", { method: "POST", headers: { cookie } }); check("old refresh token is single-use", r.status === 401);

  r = await j("/enquiries", { method: "POST", body: JSON.stringify({ name: "Test Customer", phone: "+971501234567", serviceSlug: "duct-cleaning-dubai", message: "Hello" }) });
  check("create enquiry", r.status === 201, JSON.stringify(r.body));
  r = await j("/enquiries", { method: "POST", body: JSON.stringify({ name: "X", phone: "bad" }) }); check("invalid enquiry rejected", r.status === 400);
  const when = new Date(Date.now() + 3 * 864e5).toISOString();
  r = await j("/bookings", { method: "POST", body: JSON.stringify({ name: "Test Customer", phone: "+971501234567", propertyType: "VILLA", locationSlug: "jvc", scheduledAt: when, items: [{ serviceSlug: "duct-cleaning-dubai", quantity: 1, vents: 6 }] }) });
  check("create booking (PENDING request)", r.status === 201 && r.body.status === "PENDING" && /^DC-/.test(r.body.reference), JSON.stringify(r.body));
  const ref = r.body?.reference;
  r = await j("/contact", { method: "POST", body: JSON.stringify({ name: "Test", message: "Hello there" }) }); check("contact message", r.status === 201);

  r = await j("/admin/bookings?search=" + ref, { headers: A }); check("admin finds booking", r.status === 200 && r.body.data.length === 1);
  const id = r.body.data[0]?.id;
  r = await j("/admin/bookings/" + id, { method: "PATCH", headers: A, body: JSON.stringify({ status: "CONFIRMED", internalNotes: "called customer" }) }); check("admin confirms booking", r.status === 200 && r.body.status === "CONFIRMED");
  r = await j("/admin/customers?search=Test", { headers: A }); check("customer deduplicated (1 customer)", r.body.data.length === 1);
  r = await j("/admin/enquiries", { headers: A }); check("admin lists enquiries", r.body.data.length === 1);
  r = await j("/admin/audit-logs", { headers: A }); check("audit log written", r.body.data.length >= 1);

  r = await j("/admin/pricing", { method: "POST", headers: A, body: JSON.stringify({ serviceId: (await j("/services/duct-cleaning-dubai")).body.id, method: "PER_VENT", unitPriceAed: 10, isAddOn: false, isActive: true }) });
  check("admin adds pricing rule", r.status === 201, JSON.stringify(r.body).slice(0, 120));
  r = await j("/quotes/estimate", { method: "POST", body: JSON.stringify({ serviceSlug: "duct-cleaning-dubai", propertyType: "VILLA", vents: 6, systems: 1, addOnIds: [] }) });
  check("estimate now computed from rule (6 x 10 = 60, test data)", r.body?.mode === "ESTIMATE" && r.body.total === 60, JSON.stringify(r.body));

  r = await j("/admin/blog", { method: "POST", headers: A, body: JSON.stringify({ slug: "e2e-post", title: "E2E post", body: "Body text", status: "PUBLISHED" }) }); check("admin creates blog post", r.status === 201);
  r = await j("/blog"); check("published post visible publicly", r.body.data.some((p) => p.slug === "e2e-post"));
  r = await j("/admin/services", { method: "POST", headers: A, body: JSON.stringify({ slug: "x", name: "X" }) }); check("validation error on bad service", r.status === 400);

  // ---------- scheduling ----------
  const day = new Date(Date.now() + 3 * 864e5 + 4 * 3600e3).toISOString().slice(0, 10);
  r = await j("/availability?date=" + day); check("no technicians => no slots (never simulated)", r.status === 200 && r.body.slots.length === 0 && r.body.reason === "NO_TECHNICIANS_CONFIGURED", JSON.stringify(r.body));
  r = await j("/availability?date=bad"); check("availability rejects bad date", r.status === 400);
  r = await j("/admin/users", { method: "POST", headers: A, body: JSON.stringify({ email: "tech1@example.test", name: "Tech One", password: "Tech-Password-12345", role: "TECHNICIAN" }) });
  check("admin creates technician", r.status === 201, JSON.stringify(r.body));
  const techId = r.body?.id;
  r = await j("/availability?date=" + day + "&serviceSlug=duct-cleaning-dubai"); check("slots appear once a technician exists", r.status === 200 && r.body.slots.length > 0, JSON.stringify(r.body).slice(0, 200));
  const slot0 = r.body.slots[0].start;
  const mk = (phone, at) => j("/bookings", { method: "POST", body: JSON.stringify({ name: "Slot Customer", phone, propertyType: "APARTMENT", scheduledAt: at, items: [{ serviceSlug: "duct-cleaning-dubai", quantity: 1 }] }) });
  r = await mk("+971509999999", new Date(new Date(slot0).getTime() + 17 * 60000).toISOString()); check("off-slot time rejected (409)", r.status === 409, JSON.stringify(r.body));
  r = await mk("+971509999999", slot0); check("booking on an available slot accepted as PENDING", r.status === 201 && r.body.status === "PENDING", JSON.stringify(r.body));
  const refA = r.body.reference;
  r = await j("/admin/bookings?search=" + refA, { headers: A }); const idA = r.body.data[0].id;
  r = await j("/admin/bookings/" + idA, { method: "PATCH", headers: A, body: JSON.stringify({ technicianId: techId, status: "CONFIRMED" }) }); check("admin assigns technician and confirms", r.status === 200 && r.body.technicianId === techId && r.body.status === "CONFIRMED", JSON.stringify(r.body));
  r = await j("/availability?date=" + day + "&serviceSlug=duct-cleaning-dubai"); check("taken slot disappears from availability", !r.body.slots.some((x) => x.start === slot0));
  r = await mk("+971508888888", slot0); check("same slot cannot be booked twice (409)", r.status === 409);
  r = await j("/admin/bookings/" + id, { method: "PATCH", headers: A, body: JSON.stringify({ technicianId: techId, scheduledAt: slot0 }) }); check("admin double-booking a technician refused (409)", r.status === 409, JSON.stringify(r.body));
  r = await j("/bookings/" + refA + "/cancel", { method: "POST", body: JSON.stringify({ phone: "+971500000000" }) }); check("cancel with wrong phone looks like not found (404)", r.status === 404);
  r = await j("/bookings/" + refA + "/cancel", { method: "POST", body: JSON.stringify({ phone: "+971509999999" }) }); check("customer cancels with matching phone", r.status === 201 && r.body.status === "CANCELLED", JSON.stringify(r.body));
  r = await j("/availability?date=" + day + "&serviceSlug=duct-cleaning-dubai"); check("cancelled slot is available again", r.body.slots.some((x) => x.start === slot0));
  r = await mk("+971507777777", slot0); const refB = r.body.reference;
  r = await j("/availability?date=" + day); const other = r.body.slots[r.body.slots.length - 1].start;
  r = await j("/bookings/" + refB + "/reschedule", { method: "POST", body: JSON.stringify({ phone: "+971507777777", scheduledAt: other }) }); check("reschedule returns to PENDING for staff confirmation", r.status === 201 && r.body.status === "PENDING", JSON.stringify(r.body));

  // ---------- customer portal ----------
  const reg = (email, name = "Portal User") => j("/portal/auth/register", { method: "POST", body: JSON.stringify({ name, email, password: "Portal-Password-12345" }) });
  r = await j("/portal/auth/register", { method: "POST", body: JSON.stringify({ name: "Weak", email: "weak@example.test", password: "short" }) }); check("portal rejects weak password (400)", r.status === 400);
  r = await reg("cust1@example.test"); check("customer registers", r.status === 201 && !!r.body.accessToken, JSON.stringify(r.body).slice(0, 120));
  const cTok = r.body.accessToken; const CA = { authorization: "Bearer " + cTok };
  const cCookie = (r.headers.get("set-cookie") || "").split(";")[0];
  check("portal refresh cookie is httpOnly and path-scoped", /httponly/i.test(r.headers.get("set-cookie") || "") && /path=\/api\/v1\/portal\/auth/i.test(r.headers.get("set-cookie") || ""));
  r = await reg("cust1@example.test"); check("duplicate email rejected (409)", r.status === 409);
  r = await j("/portal/me"); check("portal requires auth", r.status === 401);
  r = await j("/portal/me", { headers: CA }); check("portal me works", r.status === 200 && r.body.linked === false);
  r = await j("/admin/dashboard", { headers: CA }); check("customer token cannot call staff API (401)", r.status === 401);
  r = await j("/portal/me", { headers: A }); check("staff token cannot call portal (401)", r.status === 401);
  r = await j("/portal/bookings", { headers: CA }); check("unlinked account sees no bookings", r.status === 200 && r.body.length === 0);
  r = await j("/portal/link-booking", { method: "POST", headers: CA, body: JSON.stringify({ reference: refB, phone: "+971500000000" }) }); check("link with wrong phone refused (404)", r.status === 404);
  r = await j("/portal/link-booking", { method: "POST", headers: CA, body: JSON.stringify({ reference: refB, phone: "+971507777777" }) }); check("link booking with reference + phone", r.status === 200 && r.body.linked === true, JSON.stringify(r.body));
  r = await j("/portal/bookings", { headers: CA }); check("portal shows only this customer's bookings", r.status === 200 && r.body.length === 1 && r.body[0].reference === refB, JSON.stringify(r.body).slice(0, 200));
  check("portal booking has no internal fields", !("internalNotes" in r.body[0]) && !("customerId" in r.body[0]));
  const cTok2 = (await reg("cust2@example.test", "Other")).body.accessToken; const CB = { authorization: "Bearer " + cTok2 };
  r = await j("/portal/link-booking", { method: "POST", headers: CB, body: JSON.stringify({ reference: refB, phone: "+971507777777" }) }); check("second account cannot take over linked bookings (409)", r.status === 409);
  r = await j("/portal/bookings", { headers: CB }); check("other account sees nothing", r.status === 200 && r.body.length === 0);
  r = await j("/portal/quotations", { headers: CA }); check("portal quotations endpoint", r.status === 200 && Array.isArray(r.body));
  r = await j("/portal/auth/login", { method: "POST", body: JSON.stringify({ email: "cust1@example.test", password: "wrong-password-123" }) }); check("portal bad login rejected", r.status === 401);
  r = await j("/portal/auth/login", { method: "POST", body: JSON.stringify({ email: "nobody@example.test", password: "wrong-password-123" }) }); check("portal unknown email gives same error", r.status === 401 && r.body.message === "Invalid email or password");
  r = await j("/portal/auth/refresh", { method: "POST", headers: { cookie: cCookie } }); check("portal refresh rotates", r.status === 200 && !!r.body.accessToken);
  r = await j("/portal/auth/refresh", { method: "POST", headers: { cookie: cCookie } }); check("portal refresh token single-use", r.status === 401);

  // ---------- technician portal ----------
  const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==", "base64");
  const login = async (email, password) => (await j("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) })).body.accessToken;
  const TA = { authorization: "Bearer " + (await login("tech1@example.test", "Tech-Password-12345")) };
  r = await j("/availability?date=" + day); const tslot = r.body.slots[0].start;
  r = await mk("+971507777777", tslot); const refJ = r.body.reference;
  r = await j("/admin/bookings?search=" + refJ, { headers: A }); const idJ = r.body.data[0].id;
  r = await j("/tech/jobs?date=" + day, { headers: TA }); check("technician sees no jobs before assignment", r.status === 200 && r.body.jobs.length === 0);
  r = await j("/admin/bookings/" + idJ, { method: "PATCH", headers: A, body: JSON.stringify({ technicianId: techId, status: "ASSIGNED" }) }); check("job assigned to technician", r.status === 200);
  r = await j("/tech/jobs?date=" + day, { headers: TA }); check("technician sees only their assigned job", r.body.jobs.length === 1 && r.body.jobs[0].reference === refJ && !!r.body.jobs[0].customer.phone && !("internalNotes" in r.body.jobs[0]), JSON.stringify(r.body).slice(0, 200));
  check("job has a maps link", /google\.com\/maps/.test(r.body.jobs[0].mapsUrl));
  r = await j("/tech/jobs/" + id, { headers: TA }); check("technician cannot open another customer's booking (404)", r.status === 404);
  r = await j("/tech/jobs/" + idJ + "/complete", { method: "POST", headers: TA }); check("cannot complete before starting (400)", r.status === 400);
  r = await j("/tech/jobs/" + idJ + "/start", { method: "POST", headers: TA }); check("technician starts job", r.status === 201 && r.body.status === "IN_PROGRESS" && r.body.report.checklist.length === 6, JSON.stringify(r.body).slice(0, 200));
  const up = async (kind, buf, headers = TA) => { const fd = new FormData(); fd.append("file", new Blob([buf]), "p.png"); const x = await fetch(`${B}/tech/jobs/${idJ}/photos?kind=${kind}`, { method: "POST", headers, body: fd }); let body = null; try { body = await x.json(); } catch {} return { status: x.status, body }; };
  r = await up("BEFORE", Buffer.from("<script>alert(1)</script> not an image")); check("non-image upload refused (400)", r.status === 400, JSON.stringify(r.body));
  r = await up("BEFORE", Buffer.concat([PNG, Buffer.alloc(6 * 1024 * 1024)])); check("oversized upload refused", r.status === 413 || r.status === 400, String(r.status));
  r = await j("/tech/jobs/" + idJ + "/complete", { method: "POST", headers: TA }); check("cannot complete with unfinished checklist/photos (400)", r.status === 400);
  r = await up("BEFORE", PNG); check("before photo uploaded", r.status === 201, JSON.stringify(r.body));
  const photoId = r.body.id;
  r = await up("AFTER", PNG); check("after photo uploaded", r.status === 201);
  const cur = (await j("/tech/jobs/" + idJ, { headers: TA })).body.report.checklist;
  r = await j("/tech/jobs/" + idJ + "/report", { method: "PUT", headers: TA, body: JSON.stringify({ checklist: [...cur.map((i) => ({ ...i, done: true })), { label: "Injected item", done: true }], workNotes: "All outlets cleaned.", signatureName: "Test Customer" }) });
  check("report saved, injected checklist items ignored", r.status === 200 && r.body.report.checklist.length === 6 && r.body.report.checklist.every((i) => i.done) && r.body.report.signatureName === "Test Customer", JSON.stringify(r.body).slice(0, 200));
  r = await j("/tech/jobs/" + idJ + "/complete", { method: "POST", headers: TA }); check("technician completes job", r.status === 201 && r.body.status === "COMPLETED", JSON.stringify(r.body).slice(0, 160));
  const pr = await fetch(`${B}/tech/jobs/${idJ}/photos/${photoId}`, { headers: TA }); check("technician can view their photo", pr.status === 200 && pr.headers.get("content-type") === "image/png");
  const T2 = { authorization: "Bearer " + (await (async () => { await j("/admin/users", { method: "POST", headers: A, body: JSON.stringify({ email: "tech2@example.test", name: "Tech Two", password: "Tech-Password-12345", role: "TECHNICIAN" }) }); return login("tech2@example.test", "Tech-Password-12345"); })()) };
  r = await j("/tech/jobs/" + idJ, { headers: T2 }); check("another technician cannot open this job (404)", r.status === 404);
  const pr2 = await fetch(`${B}/tech/jobs/${idJ}/photos/${photoId}`, { headers: T2 }); check("another technician cannot read this photo (404)", pr2.status === 404);
  r = await j("/tech/jobs/" + idJ, { headers: A }); check("staff admin can view the job", r.status === 200);
  r = await j("/portal/bookings/" + refJ + "/report", { headers: CA }); check("customer sees their completed job report with photos", r.status === 200 && r.body.checklist.length === 6 && r.body.photos.length === 2 && r.body.signedBy === "Test Customer" && !("internalNotes" in r.body), JSON.stringify(r.body).slice(0, 200));
  r = await j("/portal/bookings/" + refJ + "/report", { headers: CB }); check("another customer cannot see the report (404)", r.status === 404);
  r = await j("/portal/bookings/" + refJ + "/report"); check("report requires portal login (401)", r.status === 401);
  const cp = await fetch(`${B}/portal/photos/${photoId}`, { headers: CA }); check("customer can fetch their job photo", cp.status === 200 && cp.headers.get("content-type") === "image/png");
  const cp2 = await fetch(`${B}/portal/photos/${photoId}`, { headers: CB }); check("another customer cannot fetch the photo (404)", cp2.status === 404);
  const ok = results.every(Boolean);
  console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
  if (!ok) console.log("API log tail:\n" + log.slice(-1500));
  process.exitCode = ok ? 0 : 1;
} catch (e) {
  console.error("E2E crashed:", e);
  process.exitCode = 1;
} finally {
  api?.kill();
  await server.stop().catch(() => {});
}
