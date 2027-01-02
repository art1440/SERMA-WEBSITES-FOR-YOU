import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { INDUSTRIES } from "@/content/site/industries";
import { SOLUTIONS } from "@/content/site/solutions";
import { legalDocs } from "@/i18n/legal";
import { BASE_PATH } from "@/lib/asset";
import { SITE_URL } from "@/lib/site/meta";
import { to } from "@/lib/site/routes";

export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${BASE_PATH}${path}`;

/** Every public page in both languages. Example sites under /work/<id>/ and /admin stay out (noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const legalUpdated = new Date(siteConfig.legalLastUpdated);
  const termsUpdated = new Date(legalDocs.terms.en.updated ?? siteConfig.legalLastUpdated);
  const pages: { path: string; priority: number; lastModified?: Date }[] = [
    { path: "/", priority: 1 },
    { path: "/solutions", priority: 0.9 },
    ...SOLUTIONS.map((s) => ({ path: `/solutions/${s.slug}`, priority: 0.8 })),
    { path: "/who-we-serve", priority: 0.9 },
    ...INDUSTRIES.map((i) => ({ path: `/who-we-serve/${i.slug}`, priority: 0.8 })),
    { path: "/why-serma", priority: 0.8 },
    { path: "/pricing", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/work", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/privacy", priority: 0.3, lastModified: legalUpdated },
    { path: "/terms", priority: 0.3, lastModified: termsUpdated },
    { path: "/disclaimer", priority: 0.3, lastModified: legalUpdated },
  ];
  const localized = pages.flatMap(({ path, priority, lastModified }) =>
    (["en", "es"] as const).map((l) => ({
      url: url(to(l, path)),
      priority,
      changeFrequency: (lastModified ? "yearly" : "monthly") as "yearly" | "monthly",
      ...(lastModified ? { lastModified } : {}),
      alternates: {
        languages: { en: url(to("en", path)), es: url(to("es", path)), "x-default": url(to("en", path)) },
      },
    })),
  );
  // The interactive demo is one canonical address. Spanish is a language toggle on that page, not a separate URL.
  const demo = url("/demo");
  return [
    ...localized,
    {
      url: demo,
      priority: 0.6,
      changeFrequency: "monthly" as const,
      alternates: { languages: { en: demo, es: demo, "x-default": demo } },
    },
  ];
}
