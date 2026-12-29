/**
 * Same-origin proxy for the interactive demo's loyalty APIs.
 *
 * The customer card (/loyalty/<slug>) calls /api/qr-checkin and the owner
 * dashboard (/staff/<slug>) calls /api/staff-api. Those backends still live on
 * the existing Rewards hub. This function forwards only the two public demo
 * businesses so sermawebdesign.com never becomes a front door for real clients.
 *
 * Query and JSON body slugs are checked together. A demo slug in one place
 * cannot smuggle a different business in the other. The forwarded request is
 * rewritten so the hub only ever sees the validated demo slug.
 *
 * Cookies are stripped so the /admin CRM session cannot leak to the hub.
 * No secrets are required.
 */
const HUB = "https://serma-rewards-hub.netlify.app";
const DEMO_SLUGS = new Set(["demo-barbershop", "demo-tacos"]);
const ALLOWED = new Set(["/api/qr-checkin", "/api/staff-api"]);
const SLUG_KEYS = ["slug", "c", "client"] as const;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function normalizeSlug(value: unknown) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function querySlugs(url: URL) {
  const found: string[] = [];
  for (const key of SLUG_KEYS) {
    const value = normalizeSlug(url.searchParams.get(key));
    if (value) found.push(value);
  }
  return found;
}

function parseBody(bodyText: string | null): { ok: true; slug: string; data: Record<string, unknown> | null } | { ok: false } {
  if (bodyText == null || bodyText === "") return { ok: true, slug: "", data: null };
  try {
    const parsed = JSON.parse(bodyText) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { ok: false };
    const data = parsed as Record<string, unknown>;
    if ("slug" in data && data.slug != null && data.slug !== "") {
      if (typeof data.slug !== "string") return { ok: false };
      return { ok: true, slug: normalizeSlug(data.slug), data };
    }
    return { ok: true, slug: "", data };
  } catch {
    return { ok: false };
  }
}

/** Every slug present in the query or body must be the same demo business. */
function resolveDemoSlug(url: URL, bodyText: string | null) {
  const body = parseBody(bodyText);
  if (!body.ok) return null;
  const slugs = querySlugs(url);
  if (body.slug) slugs.push(body.slug);
  if (!slugs.length) return null;
  const slug = slugs[0];
  if (!DEMO_SLUGS.has(slug)) return null;
  if (slugs.some((value) => value !== slug)) return null;
  return { slug, body: body.data };
}

export default async (req: Request) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (!ALLOWED.has(path)) return json({ error: "Not found" }, 404);
  if (req.method !== "GET" && req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const bodyText = req.method === "POST" ? await req.text() : null;
  const resolved = resolveDemoSlug(url, bodyText);
  if (!resolved) return json({ error: "Unknown business" }, 404);

  const forwardUrl = new URL(`${HUB}${path}`);
  url.searchParams.forEach((value, key) => {
    if (!(SLUG_KEYS as readonly string[]).includes(key)) forwardUrl.searchParams.set(key, value);
  });
  forwardUrl.searchParams.set("slug", resolved.slug);

  let forwardBody = bodyText;
  if (resolved.body) {
    forwardBody = JSON.stringify({ ...resolved.body, slug: resolved.slug });
  }

  const headers = new Headers();
  const contentType = req.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const staffToken = req.headers.get("x-staff-token");
  if (staffToken) headers.set("x-staff-token", staffToken);

  const upstream = await fetch(forwardUrl, {
    method: req.method,
    headers,
    body: forwardBody,
  });

  const out = new Headers();
  const upstreamType = upstream.headers.get("content-type");
  if (upstreamType) out.set("content-type", upstreamType);
  out.set("Cache-Control", "no-store");
  out.set("X-Content-Type-Options", "nosniff");
  return new Response(upstream.body, { status: upstream.status, headers: out });
};

export const config = { path: ["/api/qr-checkin", "/api/staff-api"] };
