import type { Metadata, Viewport } from "next";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

const SITE_DESCRIPTION =
  "Websites and follow-up for barbershops, restaurants, food trucks, contractors and other local service businesses that want more clients, repeat visits and revenue. Preview it first, and pay only when you love it.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SermaWebDesign — More Clients, Repeat Visits, Real Revenue",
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
    title: "More clients, repeat visits, and real revenue",
    description:
      "Your next customer is searching for you right now. We build the website and follow-up that make them call you, and you don’t pay until you’ve seen it and said yes.",
    // Stable URL. The generator lives in src/app/og-image.tsx; the static build also
    // copies its output to /opengraph-image (see scripts/stabilize-og.mjs).
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — More clients, repeat visits, and real revenue." }],
    locale: "en_US",
    alternateLocale: ["es_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "More clients, repeat visits, and real revenue",
    description: "Your next customer is searching for you. We build the website and follow-up that make them call you. Pay only when you love it.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F9FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1936" },
  ],
  colorScheme: "light dark",
};
