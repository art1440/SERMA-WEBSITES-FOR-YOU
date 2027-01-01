import type { NextConfig } from "next";
import { securityHeaders } from "./src/config/csp";

const isDev = process.env.NODE_ENV !== "production";

/**
 * STATIC_EXPORT=true → fully static site in /out (used by Netlify; security
 * headers are written to public/_headers from src/config/csp.ts). Otherwise →
 * normal Next.js server build with the same headers set here.
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const headers = securityHeaders({ dev: isDev });

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Netlify sets CONTEXT at build time ("production", "deploy-preview", "branch-deploy").
  // Lets preview-only notes (e.g. legal sections awaiting review) stay off the live site.
  env: { NEXT_PUBLIC_DEPLOY_CONTEXT: process.env.CONTEXT ?? "local" },
  reactStrictMode: true,
  // The site has several root layouts (English, Spanish, example sites), so the 404 page is its own document.
  experimental: { globalNotFound: true },
  ...(staticExport
    ? {
        output: "export",
        trailingSlash: true,
        basePath,
        images: { unoptimized: true },
      }
    : {
        async headers() {
          return [
            { source: "/:path*", headers },
            {
              source: "/media/:file*",
              headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
            },
          ];
        },
        // `next dev` / `next start` do not apply Netlify redirects. Map the
        // public demo URLs onto the static HTML files in /public.
        async rewrites() {
          return [
            { source: "/demo", destination: "/demo.html" },
            { source: "/demo/", destination: "/demo.html" },
            { source: "/loyalty/demo-barbershop", destination: "/loyalty.html" },
            { source: "/loyalty/demo-barbershop/", destination: "/loyalty.html" },
            { source: "/loyalty/demo-tacos", destination: "/loyalty.html" },
            { source: "/loyalty/demo-tacos/", destination: "/loyalty.html" },
            { source: "/staff/demo-barbershop", destination: "/staff.html" },
            { source: "/staff/demo-barbershop/", destination: "/staff.html" },
            { source: "/staff/demo-tacos", destination: "/staff.html" },
            { source: "/staff/demo-tacos/", destination: "/staff.html" },
            { source: "/rewards/privacy", destination: "/rewards/privacy.html" },
            { source: "/rewards/privacy/", destination: "/rewards/privacy.html" },
            { source: "/rewards/terms", destination: "/rewards/terms.html" },
            { source: "/rewards/terms/", destination: "/rewards/terms.html" },
          ];
        },
      }),
};

export default nextConfig;
