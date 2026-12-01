/**
 * Content-Security-Policy: first-party only. No third-party scripts, styles,
 * fonts, frames or beacons can load — this enforces the zero-cookie /
 * zero-tracker promise at the browser level, not just by convention.
 *
 * This module is the only copy of the policy. `next.config.ts` sends it when
 * the site is run as a server. The Netlify static build writes the same
 * production value into `public/_headers` (see scripts/write-headers.mjs).
 */
export function buildCsp({ dev = false, meta = false }: { dev?: boolean; meta?: boolean } = {}) {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "media-src 'self'",
    "font-src 'self'",
    `connect-src 'self'${dev ? " ws: wss:" : ""}`,
    // frame-ancestors is only honored as a header; browsers ignore it in <meta>.
    ...(meta ? [] : ["frame-ancestors 'none'"]),
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

/** The other security headers that travel with the policy. Same list for Netlify and `next start`. */
export const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
  ["Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()"],
];

export function securityHeaders({ dev = false }: { dev?: boolean } = {}) {
  return [
    { key: "Content-Security-Policy", value: buildCsp({ dev }) },
    ...SECURITY_HEADERS.map(([key, value]) => ({ key, value })),
  ];
}

/** Netlify `_headers` document for every page. Production policy (no dev exceptions). */
export function netlifyHeadersDocument() {
  const rows = securityHeaders().map((h) => `  ${h.key}: ${h.value}`);
  return ["/*", ...rows, ""].join("\n");
}
