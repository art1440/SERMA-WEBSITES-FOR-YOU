import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    siteName: "SermaWebDesign",
    title: "You manage the business. We manage the systems.",
    description:
      "More customers and more money on autopilot. Website, Google Maps, AI search, missed-call text-back, 5-star reviews, and repeat-client reminders — handled for you.",
    url: `${siteUrl}${BASE_PATH}/`,
    locale: "en_US",
    alternateLocale: ["es_US"],
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — You manage the business. We manage the systems." }],
  },
};

export default HomePage;
