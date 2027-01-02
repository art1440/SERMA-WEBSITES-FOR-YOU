import { siteConfig } from "@/config/site";
import { ABOUT_PAGE } from "@/content/site/pages";
import { HOME } from "@/content/site/home";
import type { Faq } from "@/content/site/types";
import { TIERS, type Tier } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { BASE_PATH } from "@/lib/asset";
import { SITE_URL } from "@/lib/site/meta";
import { to } from "@/lib/site/routes";

const abs = (path: string) => `${SITE_URL}${BASE_PATH}${path}`;

export const ORG_ID = `${SITE_URL}${BASE_PATH}/#serma`;
export const ORG_ORG_ID = `${SITE_URL}${BASE_PATH}/#organization`;

/** Profiles to add once they exist. Left empty on purpose: never invent a sameAs URL. */
export const SAME_AS: string[] = [
  // TODO(owner): Google Business Profile URL
  // TODO(owner): Bing Places URL
  // TODO(owner): Apple Business Connect URL
  // TODO(owner): LinkedIn company page
  // TODO(owner): Facebook page
  // TODO(owner): Instagram profile
  // TODO(owner): Yelp listing
  // TODO(owner): BBB profile
];

const areaServed = [
  { "@type": "City", name: "Austin", containedInPlace: { "@type": "State", name: "Texas" } },
  { "@type": "AdministrativeArea", name: "Central Texas" },
];

const founders = ABOUT_PAGE.founders.people.map((p) => ({
  "@type": "Person" as const,
  name: p.name,
  jobTitle: p.role.en,
}));

/** Organization + ProfessionalService. Facts only: no ratings, reviews, street address. */
export function organizationGraph(locale: Locale) {
  const shared = {
    name: siteConfig.name,
    alternateName: "Serma",
    url: abs("/"),
    description: HOME.metaDescription[locale],
    email: siteConfig.contactEmail,
    ...(siteConfig.contactPhone ? { telephone: siteConfig.contactPhone.e164 } : {}),
    founder: founders,
    areaServed,
    availableLanguage: ["en", "es"],
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": ORG_ORG_ID, ...shared },
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        ...shared,
        parentOrganization: { "@id": ORG_ORG_ID },
        knowsLanguage: ["English", "Spanish"],
      },
    ],
  };
}

export function breadcrumbList(locale: Locale, crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(to(locale, c.path)),
    })),
  };
}

export function faqPage(locale: Locale, items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q[locale],
      acceptedAnswer: { "@type": "Answer", text: item.a[locale] },
    })),
  };
}

export function serviceJsonLd(
  locale: Locale,
  opts: { name: string; description: string; path: string; plan: Tier["id"] },
) {
  const tier = TIERS.find((t) => t.id === opts.plan)!;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: abs(to(locale, opts.path)),
    provider: { "@id": ORG_ID },
    areaServed,
    availableLanguage: ["en", "es"],
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: String(tier.price.amount),
      description:
        locale === "es"
          ? `${tier.name.es}: ${tier.price.amount} dólares al mes, más un pago único por hacer el sitio, cotizado según el negocio.`
          : `${tier.name.en}: $${tier.price.amount} a month, plus a one-time build fee quoted for the business.`,
    },
  };
}

export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
