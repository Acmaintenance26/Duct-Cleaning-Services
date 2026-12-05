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
  const t = await c.query("select count(*)::int n from information_schema.tables where table_schema='public'");
  check("migration creates tables", t.rows[0].n === 21, `tables=${t.rows[0].n}`);
  await c.end();

  const env = { ...process.env, DATABASE_URL: url, JWT_ACCESS_SECRET: "e2e-secret-e2e-secret-e2e-secret", ADMIN_EMAIL: "admin@example.test", ADMIN_PASSWORD: "E2e-Password-12345", PORT: String(PORT_API), CORS_ORIGINS: "http://localhost:3000", NODE_ENV: "development" };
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
