// Cloudflare Pages Function: POST saves an access request, GET lists them for /admin.
// Bindings (wrangler.toml / dashboard): DB = D1 database, ADMIN_KEY = secret.

interface Env {
  DB: D1Database;
  ADMIN_KEY?: string;
}

const PRODUCTS = ["general", "idea", "fanout-radar", "droplens", "cartping", "autorank", "pageforge", "paytrail", "newdoor"];
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const json = (data: unknown, status = 200) => Response.json(data, { status });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }
  if (clean(body.website, 200)) return json({ ok: true }); // honeypot

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const product = clean(body.product, 50);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ ok: false, error: "Please add your name and a valid email." }, 400);
  if (!PRODUCTS.includes(product)) return json({ ok: false, error: "Please choose a product." }, 400);
  if (!env.DB) return json({ ok: false, error: "offline" }, 503);

  await env.DB.prepare(
    "INSERT INTO access_requests (name, email, product, whatsapp, company, message) VALUES (?, ?, ?, ?, ?, ?)"
  )
    .bind(name, email, product, clean(body.whatsapp, 40), clean(body.company, 120), clean(body.message, 2000))
    .run();
  return json({ ok: true });
};

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.ADMIN_KEY || request.headers.get("x-admin-key") !== env.ADMIN_KEY) return json({ ok: false, error: "Wrong admin key" }, 401);
  if (!env.DB) return json({ ok: false, error: "Database not configured" }, 503);
  const { results } = await env.DB.prepare(
    "SELECT id AS _id, name, email, product, whatsapp, company, message, created_at AS createdAt FROM access_requests ORDER BY id DESC LIMIT 500"
  ).all();
  return json({ ok: true, rows: results });
};
