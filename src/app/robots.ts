import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = (process.env.SITE_URL ?? "https://sermawebdesign.com").replace(/\/$/, "");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Search engines and AI answer engines that should be able to read the public site. */
const CRAWLERS = [
  "*",
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
] as const;

const disallow = ["/admin", "/admin/", "/loyalty/", "/staff/", "/rewards/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow })),
    sitemap: `${siteUrl}${basePath}/sitemap.xml`,
    host: siteUrl.replace(/^https?:\/\//, ""),
  };
}
