// Full-stack test: real Postgres + backend + public site + admin + real Chrome.
// Usage: CHROME_PATH=/usr/bin/google-chrome node scripts/e2e-stack.mjs
import EmbeddedPostgres from "embedded-postgres";
import { chromium } from "playwright-core";
import { spawn, execSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url + "/../apps/backend/");
const pg = createRequire(new URL("../apps/backend/package.json", import.meta.url))("pg");

const root = new URL("..", import.meta.url).pathname;
const PORT = { db: 54330, api: 4100, web: 3000, admin: 3001 };
const dataDir = "/tmp/duct-stack-pgdata";
rmSync(dataDir, { recursive: true, force: true });
const server = new EmbeddedPostgres({ databaseDir: dataDir, user: "duct", password: "ductpw", port: PORT.db, persistent: false });
const procs = [];
const results = [];
const check = (name, ok, extra = "") => { results.push(ok); console.log(ok ? "PASS" : "FAIL", name, extra); };
const run = (cmd, cwd, env) => execSync(cmd, { cwd, env: { ...process.env, ...env }, stdio: "pipe", timeout: 280000 });
const up = async (url) => { for (let i = 0; i < 80; i++) { try { const r = await fetch(url); if (r.status < 500) return true; } catch {} await new Promise((r) => setTimeout(r, 500)); } return false; };

let browser;
try {
  await server.initialise(); await server.start(); await server.createDatabase("duct");
  const dbUrl = `postgresql://duct:ductpw@localhost:${PORT.db}/duct`;
  const c = new pg.Client({ connectionString: dbUrl }); await c.connect();
  await c.query(readFileSync(root + "apps/backend/prisma/migrations/20261205000000_init/migration.sql", "utf8")); await c.query(readFileSync(root + "apps/backend/prisma/migrations/20261205120000_scheduling/migration.sql", "utf8")); await c.query(readFileSync(root + "apps/backend/prisma/migrations/20261205130000_customer_portal/migration.sql", "utf8")); await c.end();

  const apiEnv = { DATABASE_URL: dbUrl, JWT_ACCESS_SECRET: "stack-secret-stack-secret-stack-secret", ADMIN_EMAIL: "admin@example.test", ADMIN_PASSWORD: "Stack-Password-12345", PORT: String(PORT.api), CORS_ORIGINS: `http://localhost:${PORT.web},http://localhost:${PORT.admin}`, NODE_ENV: "development" };
  run("npx ts-node prisma/seed.ts", root + "apps/backend", apiEnv);
  const apiUrl = `http://localhost:${PORT.api}/api/v1`;

  console.log("building web + admin against", apiUrl);
  run("npx next build", root + "apps/frontend", { NEXT_PUBLIC_API_URL: apiUrl, NEXT_TELEMETRY_DISABLED: "1" });
  run("npx next build", root + "apps/admin", { NEXT_PUBLIC_API_URL: apiUrl, NEXT_TELEMETRY_DISABLED: "1" });

  procs.push(spawn("node", ["dist/src/main.js"], { cwd: root + "apps/backend", env: { ...process.env, ...apiEnv }, stdio: "ignore" }));
  procs.push(spawn("npx", ["next", "start", "-p", String(PORT.web)], { cwd: root + "apps/frontend", env: { ...process.env, NEXT_PUBLIC_API_URL: apiUrl }, stdio: "ignore" }));
  procs.push(spawn("npx", ["next", "start", "-p", String(PORT.admin)], { cwd: root + "apps/admin", env: { ...process.env, NEXT_PUBLIC_API_URL: apiUrl }, stdio: "ignore" }));
  check("services up", (await up(apiUrl + "/health")) && (await up(`http://localhost:${PORT.web}/`)) && (await up(`http://localhost:${PORT.admin}/login`)));

  browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const web = (p) => `http://localhost:${PORT.web}${p}`;
  const adm = (p) => `http://localhost:${PORT.admin}${p}`;

  // --- customer journey on the public site
  const cust = await browser.newPage();
  const errs = []; cust.on("pageerror", (e) => errs.push(e.message));
  await cust.goto(web("/pricing")); await cust.waitForTimeout(1500);
  check("estimator reaches API and asks for a quotation when no rules", await cust.getByText("We price duct cleaning after learning").isVisible());
  await cust.goto(web("/booking"));
  await cust.fill("#name", "Stack Test"); await cust.fill("#phone", "+971501112233");
  const d = new Date(Date.now() + 3 * 864e5); d.setMinutes(0);
  await cust.fill("#date", d.toISOString().slice(0, 10));
  await cust.locator("#when").waitFor({ timeout: 10000 });
  check("no technicians => form is honest that live times are unavailable", await cust.getByText(/Live appointment times are not available yet/).isVisible());
  await cust.fill("#when", d.toISOString().slice(0, 16));
  await cust.selectOption("#location", "dubai-marina");
  await cust.getByRole("button", { name: "Request inspection" }).click();
  await cust.getByRole("heading", { name: "Request received" }).waitFor({ timeout: 15000 });
  const refText = await cust.getByText(/DC-\d{6}-[0-9A-F]{6}/).first().innerText();
  const ref = refText.match(/DC-\d{6}-[0-9A-F]{6}/)[0];
  check("booking form creates a request with reference", !!ref, ref);
  check("booking says it is a request, not confirmed", await cust.getByText(/not a confirmed appointment/).first().isVisible());
  await cust.goto(web("/booking")); await cust.getByRole("button", { name: "Request inspection" }).click();
  check("booking form validates empty input client-side", await cust.getByText("Enter a valid phone number").isVisible() || (await cust.locator("[aria-invalid=true]").count()) > 0);

  // --- live slots once a technician exists ---
  const API = `http://localhost:${PORT.api}/api/v1`;
  const lg = await (await fetch(API + "/auth/login", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: "admin@example.test", password: "Stack-Password-12345" }) })).json();
  const mt = await fetch(API + "/admin/users", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + lg.accessToken }, body: JSON.stringify({ email: "tech@example.test", name: "Tech Stack", password: "Tech-Password-12345", role: "TECHNICIAN" }) });
  check("technician created for slot test", mt.status === 201);
  await cust.goto(web("/booking"));
  await cust.fill("#name", "Slot Test"); await cust.fill("#phone", "+971502223344");
  const d2 = new Date(Date.now() + 4 * 864e5);
  await cust.fill("#date", d2.toISOString().slice(0, 10));
  await cust.getByText("Available times (Dubai time)").waitFor({ timeout: 10000 });
  check("slot picker shows real available times", (await cust.locator('input[name="slot"]').count()) > 0);
  await cust.getByRole("button", { name: "Request inspection" }).click();
  check("must choose a slot before submitting", await cust.getByText("Please choose one of the available times.").isVisible());
  await cust.locator('label:has(input[name="slot"])').first().click();
  await cust.getByRole("button", { name: "Request inspection" }).click();
  await cust.getByRole("heading", { name: "Request received" }).waitFor({ timeout: 15000 });
  check("booking on a chosen slot succeeds", true);
  await cust.goto(web("/booking/manage"));
  check("manage booking page loads", await cust.getByRole("heading", { name: "Manage your booking" }).isVisible());

  // --- customer portal ---
  await cust.goto(web("/account"));
  await cust.getByRole("button", { name: "Create account" }).click();
  await cust.fill("#name", "Portal Tester"); await cust.fill("#email", "portal@example.test"); await cust.fill("#password", "Portal-Password-12345");
  await cust.locator("form[aria-label='Create account'] button[type=submit]").click();
  await cust.getByText("Signed in as").waitFor({ timeout: 15000 });
  check("customer can register and is signed in", true);
  check("unlinked account sees link-booking prompt and no bookings", await cust.getByRole("heading", { name: "Link your bookings" }).isVisible() && await cust.getByText("No bookings to show yet").isVisible());
  await cust.fill("#reference", ref); await cust.fill("input[name=phone]", "+971500000000");
  await cust.getByRole("button", { name: "Link booking" }).click();
  await cust.getByText("Booking not found").waitFor({ timeout: 10000 });
  check("linking with the wrong phone is refused", true);
  await cust.fill("input[name=phone]", "+971501112233");
  await cust.getByRole("button", { name: "Link booking" }).click();
  await cust.getByText(ref).first().waitFor({ timeout: 10000 });
  check("after linking, the customer sees their booking", true);
  check("pending booking is described as a request, not confirmed", await cust.getByText("This is a request until we confirm it.").first().isVisible());
  await cust.reload({ waitUntil: "load" });
  await cust.getByText("Signed in as").waitFor({ timeout: 15000 });
  check("portal session survives reload via refresh cookie", true);
  await cust.getByRole("button", { name: "Sign out" }).click();
  await cust.getByRole("button", { name: "Sign in" }).first().waitFor({ timeout: 10000 });
  check("customer can sign out", true);
  await cust.goto(web("/contact")); await cust.fill("#c-name", "Stack Test"); await cust.fill("#c-msg", "Hello, question about ducts");
  await cust.getByRole("button", { name: "Send message" }).click();
  await cust.getByText("Thank you. Your message has been received.").waitFor({ timeout: 15000 });
  check("contact form works", true);

  // --- admin journey
  const ad = await browser.newPage(); ad.on("pageerror", (e) => errs.push("admin " + e.message));
  await ad.goto(adm("/")); await ad.waitForURL(/\/login/, { timeout: 15000 });
  check("admin redirects anonymous users to login", true);
  await ad.fill("#email", "admin@example.test"); await ad.fill("#password", "wrong-password-1"); await ad.getByRole("button", { name: "Sign in" }).click();
  await ad.getByRole("alert").waitFor(); check("wrong password shows error", true);
  await ad.fill("#password", "Stack-Password-12345"); await ad.getByRole("button", { name: "Sign in" }).click();
  await ad.getByRole("heading", { name: "Dashboard" }).waitFor({ timeout: 15000 });
  await ad.getByText("Total bookings").waitFor({ timeout: 15000 });
  check("admin login works and dashboard loads", true);
  await ad.waitForFunction(() => document.querySelector("p.text-3xl")?.textContent === "2", null, { timeout: 15000 }).catch(() => {});
  check("dashboard counts the new pending booking", (await ad.locator("p.text-3xl").first().innerText()) === "2");
  await ad.reload(); await ad.getByRole("heading", { name: "Dashboard" }).waitFor({ timeout: 15000 });
  check("session survives reload via refresh cookie", true);
  await ad.getByRole("link", { name: "Bookings" }).click();
  await ad.getByText(ref).waitFor({ timeout: 15000 });
  check("admin sees the customer's booking", true);
  await ad.getByLabel(`Status for ${ref}`).selectOption("CONFIRMED");
  await ad.waitForTimeout(1200); await ad.reload(); await ad.getByText(ref).waitFor({ timeout: 15000 });
  check("status change persisted", (await ad.getByLabel(`Status for ${ref}`).inputValue()) === "CONFIRMED");
  await ad.getByRole("link", { name: "Enquiries" }).click(); await ad.getByRole("heading", { name: "Enquiries" }).waitFor();
  await ad.getByRole("link", { name: "Pricing" }).click();
  await ad.getByLabel("Unit price (AED)").waitFor();
  await ad.selectOption("#serviceId", { label: "Duct Cleaning Dubai" });
  await ad.selectOption("#method", "PER_VENT"); await ad.fill("#unitPriceAed", "10");
  await ad.getByRole("button", { name: "Add rule" }).click();
  await ad.locator("td", { hasText: "PER_VENT" }).first().waitFor({ timeout: 10000 });
  check("admin adds a pricing rule (test value)", true);
  await cust.goto(web("/pricing")); await cust.fill("#vents", "6"); await cust.waitForTimeout(2000);
  check("public estimator now shows computed estimate", await cust.getByText("AED 60").first().isVisible());
  check("estimate carries the disclaimer", await cust.getByText(/not a confirmed quotation/).first().isVisible());
  await ad.getByRole("link", { name: "Audit log" }).click(); await ad.getByText("booking.update").waitFor({ timeout: 10000 });
  check("audit log shows admin actions", true);
  await ad.getByRole("button", { name: "Sign out" }).click(); await ad.waitForURL(/\/login/);
  check("sign out returns to login", true);
  check("no uncaught page errors", errs.length === 0, errs.slice(0, 3).join(" | "));
  console.log(`\n${results.filter(Boolean).length}/${results.length} checks passed`);
  process.exitCode = results.every(Boolean) ? 0 : 1;
} catch (e) {
  console.error("STACK E2E crashed:", e.message?.slice(0, 600));
  process.exitCode = 1;
} finally {
  await browser?.close().catch(() => {});
  procs.forEach((p) => { try { process.kill(-p.pid); } catch {} p.kill(); });
  await server.stop().catch(() => {});
}
