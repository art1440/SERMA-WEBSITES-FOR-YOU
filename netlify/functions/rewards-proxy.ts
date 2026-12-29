/**
 * Same-origin proxy for the interactive demo's loyalty APIs.
 *
 * The customer card (/loyalty/<slug>) calls /api/qr-checkin and the owner
 * dashboard (/staff/<slug>) calls /api/staff-api. Those backends still live on
 * the existing Rewards hub. This function forwards only the two public demo
 * businesses so sermawebdesign.com never becomes a front door for real clients.
 *
 * Cookies are stripped so the /admin CRM session cannot leak to the hub.
 * No secrets are required.
 */
const HUB = "https://serma-rewards-hub.netlify.app";
const DEMO_SLUGS = new Set(["demo-barbershop", "demo-tacos"]);
const ALLOWED = new Set(["/api/qr-checkin", "/api/staff-api"]);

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

function slugFrom(url: URL, bodyText: string | null) {
  const fromQuery = (url.searchParams.get("slug") ?? "").toLowerCase();
  if (fromQuery) return fromQuery;
  if (!bodyText) return "";
  try {
    const parsed = JSON.parse(bodyText) as { slug?: unknown };
    return typeof parsed.slug === "string" ? parsed.slug.toLowerCase() : "";
  } catch {
    return "";
  }
}

export default async (req: Request) => {
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  if (!ALLOWED.has(path)) return json({ error: "Not found" }, 404);
  if (req.method !== "GET" && req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const bodyText = req.method === "POST" ? await req.text() : null;
  const slug = slugFrom(url, bodyText);
  if (!DEMO_SLUGS.has(slug)) return json({ error: "Unknown business" }, 404);

  const headers = new Headers();
  const contentType = req.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const staffToken = req.headers.get("x-staff-token");
  if (staffToken) headers.set("x-staff-token", staffToken);

  const upstream = await fetch(`${HUB}${path}${url.search}`, {
    method: req.method,
    headers,
    body: bodyText,
  });

  const out = new Headers();
  const upstreamType = upstream.headers.get("content-type");
  if (upstreamType) out.set("content-type", upstreamType);
  out.set("Cache-Control", "no-store");
  out.set("X-Content-Type-Options", "nosniff");
  return new Response(upstream.body, { status: upstream.status, headers: out });
};

export const config = { path: ["/api/qr-checkin", "/api/staff-api"] };
