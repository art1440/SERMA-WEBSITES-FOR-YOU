import type { Metadata, Viewport } from "next";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

const SITE_DESCRIPTION =
  "Websites for barbershops, salons, restaurants and contractors that turn searches into calls. We write and build it for you, and you only pay once you’ve seen it and said yes. Get your free preview.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SermaWebDesign — Websites That Bring In More Customers",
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
    title: "Premium websites that really make your business stand out",
    description:
      "Your next customer is searching for you right now. We build the website that makes them call you, and you don’t pay until you’ve seen it and said yes.",
    // The image comes from src/app/og-image.tsx, attached by each route group's opengraph-image.tsx.
    locale: "en_US",
    alternateLocale: ["es_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium websites that really make your business stand out",
    description: "Your next customer is searching for you. We build the website that makes them call you. Pay only when you love it.",
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7FAFE" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1220" },
  ],
  colorScheme: "light dark",
};
