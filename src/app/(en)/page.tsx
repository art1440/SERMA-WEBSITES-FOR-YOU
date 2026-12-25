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
      "High-Converting Website, Missed-Call Text-Back, 5-Star Google Reviews, and automatic follow-up — all handled for you.",
    url: `${siteUrl}${BASE_PATH}/`,
    locale: "en_US",
    alternateLocale: ["es_US"],
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — You manage the business. We manage the systems." }],
  },
};

export default HomePage;
