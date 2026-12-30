import type { Metadata, Viewport } from "next";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

const SITE_DESCRIPTION =
  "More customers and more money on autopilot. Website, Google Maps, AI search, missed-call text-back, 5-star reviews, and repeat-client reminders — handled for you.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SermaWebDesign — You manage the business. We manage the systems.",
    template: "%s — SermaWebDesign",
  },
  description: SITE_DESCRIPTION,
  // Home page defaults; /es sets its own, and the legal pages override with their canonical only.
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
    title: "You manage the business. We manage the systems.",
    description:
      "More customers and more money on autopilot. Website, Google Maps, AI search, missed-call text-back, 5-star reviews, and repeat-client reminders — handled for you.",
    // Stable URL. The generator lives in src/app/og-image.tsx; the static build also
    // copies its output to /opengraph-image (see scripts/stabilize-og.mjs).
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — You manage the business. We manage the systems." }],
    locale: "en_US",
    alternateLocale: ["es_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "You manage the business. We manage the systems.",
    description: "More customers and more money on autopilot. Website, Google Maps, AI search, missed-call text-back, 5-star reviews, and repeat-client reminders — handled for you.",
    images: ["/opengraph-image"],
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
