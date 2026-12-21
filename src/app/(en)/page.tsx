import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    siteName: "SermaWebDesign",
    title: "More clients, repeat visits, and real revenue",
    description:
      "Your next customer is searching for you right now. We build the website and follow-up that make them call you, and you don’t pay until you’ve seen it and said yes.",
    url: `${siteUrl}${BASE_PATH}/`,
    locale: "en_US",
    alternateLocale: ["es_US"],
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — More clients, repeat visits, and real revenue." }],
  },
};

export default HomePage;
