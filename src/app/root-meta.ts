import type { Metadata, Viewport } from "next";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

const HEADLINE = "You run the business. We build the site & run the systems.";
const SITE_DESCRIPTION =
  "You run the business. We build the site and run the systems: Google Maps, missed-call texts, reviews, reminders, offers and rewards.";

/** Made by scripts/make-site-share.mjs. */
const SHARE = `${BASE_PATH}/media/site/share-en-v2.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Serma: ${HEADLINE}`,
    template: "%s | Serma",
  },
  description: SITE_DESCRIPTION,
  // Defaults for the example sites and /admin, which set their own title and noindex. The main site uses lib/site/meta.ts.
  alternates: {
    canonical: `${BASE_PATH}/`,
    languages: {
      en: `${BASE_PATH}/`,
      es: `${BASE_PATH}/es/`,
      "x-default": `${BASE_PATH}/`,
    },
  },
  openGraph: {
    type: "website",
    siteName: "SermaWebDesign",
    title: HEADLINE,
    description: SITE_DESCRIPTION,
    images: [{ url: SHARE, width: 1200, height: 630, alt: `Serma. ${HEADLINE}` }],
    locale: "en_US",
    alternateLocale: ["es_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: HEADLINE,
    description: SITE_DESCRIPTION,
    images: [SHARE],
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e8f0f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  colorScheme: "light dark",
};
